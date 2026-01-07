import { createServer } from "http";
import next from "next";
import { WebSocketServer } from "ws";
import { PrismaClient } from "@prisma/client";
import { jwtVerify } from "jose";

const dev = process.env.NODE_ENV !== "production";
const app = next({ dev });
const handle = app.getRequestHandler();
const prisma = new PrismaClient();

const rooms = new Map();

function parseCookies(cookieHeader = "") {
  return Object.fromEntries(
    cookieHeader
      .split(";")
      .map((part) => part.trim())
      .filter(Boolean)
      .map((part) => {
        const index = part.indexOf("=");
        if (index === -1) return [part, ""];
        return [part.slice(0, index), part.slice(index + 1)];
      })
  );
}

async function getSession(cookieHeader) {
  const cookies = parseCookies(cookieHeader);
  const token = cookies.vp_session;
  const secret = process.env.AUTH_SECRET;

  if (!token || !secret) {
    return null;
  }

  try {
    const { payload } = await jwtVerify(token, new TextEncoder().encode(secret));
    if (!payload.sub || typeof payload.email !== "string") {
      return null;
    }
    return {
      userId: payload.sub,
      email: payload.email,
      role: payload.role,
    };
  } catch {
    return null;
  }
}

function addToRoom(chatId, ws) {
  if (!rooms.has(chatId)) {
    rooms.set(chatId, new Set());
  }
  rooms.get(chatId).add(ws);
}

function broadcastToRoom(chatId, payload) {
  const room = rooms.get(chatId);
  if (!room) return;
  const message = JSON.stringify(payload);
  for (const client of room) {
    if (client.readyState === client.OPEN) {
      client.send(message);
    }
  }
}

function removeFromRoom(chatId, ws) {
  const room = rooms.get(chatId);
  if (!room) return;
  room.delete(ws);
  if (room.size === 0) {
    rooms.delete(chatId);
  }
}

async function handleJoin(ws, req, chatId) {
  const chat = await prisma.chat.findUnique({ where: { id: chatId } });
  if (!chat) {
    ws.send(JSON.stringify({ type: "error", message: "Chat not found." }));
    ws.close();
    return;
  }

  const session = await getSession(req.headers.cookie);
  let senderType = "ANON";
  let senderUserId = null;

  if (session) {
    if (session.userId === chat.userId) {
      senderType = "USER";
      senderUserId = session.userId;
    } else if (session.userId === chat.therapistId) {
      senderType = "THERAPIST";
      senderUserId = session.userId;
    } else {
      ws.send(JSON.stringify({ type: "error", message: "Unauthorized." }));
      ws.close();
      return;
    }
  } else if (chat.userId) {
    ws.send(JSON.stringify({ type: "error", message: "Unauthorized." }));
    ws.close();
    return;
  }

  ws.chatId = chatId;
  ws.senderType = senderType;
  ws.senderUserId = senderUserId;
  addToRoom(chatId, ws);

  ws.send(JSON.stringify({ type: "joined", chatId, senderType }));

  let therapistName = null;
  if (senderType === "THERAPIST") {
    const therapist = await prisma.user.findUnique({
      where: { id: senderUserId },
      select: { firstName: true, lastName: true },
    });
    if (therapist) {
      therapistName = `${therapist.firstName} ${therapist.lastName}`;
    }
  }

  broadcastToRoom(chatId, {
    type: "presence",
    chatId,
    senderType,
    status: "joined",
    therapistName,
  });
}

async function handleMessage(ws, content) {
  if (!ws.chatId || !content) {
    return;
  }

  const chatId = ws.chatId;
  const room = rooms.get(chatId);
  if (!room) return;

  const chat = await prisma.chat.findUnique({ where: { id: chatId } });
  if (!chat) return;

  const createdAt = new Date().toISOString();
  const persisted = await prisma.message.create({
    data: {
      chatId,
      senderType: ws.senderType,
      senderUserId: ws.senderUserId,
      content,
    },
  });

  const payload = {
    type: "message",
    chatId,
    senderType: ws.senderType,
    content,
    createdAt: persisted?.createdAt?.toISOString() ?? createdAt,
  };

  for (const client of room) {
    if (client.readyState === client.OPEN) {
      client.send(JSON.stringify(payload));
    }
  }
}

await app.prepare();

const server = createServer((req, res) => {
  handle(req, res);
});

const wss = new WebSocketServer({ noServer: true });

server.on("upgrade", (req, socket, head) => {
  if (req.url?.startsWith("/ws")) {
    wss.handleUpgrade(req, socket, head, (ws) => {
      wss.emit("connection", ws, req);
    });
  } else {
    socket.destroy();
  }
});

wss.on("connection", (ws, req) => {
  ws.isAlive = true;
  ws.on("pong", () => {
    ws.isAlive = true;
  });

  ws.on("message", async (raw) => {
    try {
      const data = JSON.parse(raw.toString());
      if (data.type === "join" && typeof data.chatId === "string") {
        await handleJoin(ws, req, data.chatId);
        return;
      }
      if (data.type === "message" && typeof data.content === "string") {
        const trimmed = data.content.trim();
        if (trimmed.length > 0 && trimmed.length <= 2000) {
          await handleMessage(ws, trimmed);
        }
      }
    } catch {
      ws.send(JSON.stringify({ type: "error", message: "Invalid payload." }));
    }
  });

  ws.on("close", () => {
    if (ws.chatId) {
      broadcastToRoom(ws.chatId, {
        type: "presence",
        chatId: ws.chatId,
        senderType: ws.senderType,
        status: "left",
      });
      removeFromRoom(ws.chatId, ws);
    }
  });
});

setInterval(() => {
  wss.clients.forEach((ws) => {
    if (!ws.isAlive) {
      return ws.terminate();
    }
    ws.isAlive = false;
    ws.ping();
  });
}, 30000);

const port = Number(process.env.PORT) || 3000;
server.listen(port, () => {
  console.log(`Server ready on http://localhost:${port}`);
});
