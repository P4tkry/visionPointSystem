# VisionPoint - TODO

## 0. Repo & setup
- [ ] Confirm project structure, add base folders (`app/`, `prisma/`, `src/` if needed).
- [ ] Configure Next.js (App Router) with TypeScript.
- [ ] Configure Prisma + SQLite and init schema.

## 1. Data models (Prisma)
- [ ] `User` model with required fields and roles (USER | THERAPIST | ADMIN).
- [ ] Enforce exactly one ADMIN (app logic + migration checks if needed).
- [ ] `TherapistProfile` with required `specialization`.
- [ ] `Chat` with optional `userId` and `therapistId`.
- [ ] `Message` with `senderType` and optional `senderUserId`.

## 2. Auth & security
- [ ] Password hashing (argon2/bcrypt).
- [ ] Auth flow (session or JWT).
- [ ] Middleware RBAC enforcing 3 roles.
- [ ] Access control to chat participants only.

## 3. WebSocket chat
- [ ] WebSocket server setup (rooms by `chatId`).
- [ ] Reconnect handling.
- [ ] Participant validation and authorization.
- [ ] Anonymous chat (no history in UI).
- [ ] Logged-in chat with full history.

## 4. User flows & pages (Next.js)
- [ ] Landing page hero with CTA + values.
- [ ] Anonymous chat flow: therapist selection -> chat.
- [ ] Auth pages (register/login).
- [ ] User dashboard with chat history and start new chat.
- [ ] Therapist dashboard (if needed for availability).
- [ ] Admin tools to promote USER -> THERAPIST.

## 5. UI/UX styling (per spec)
- [ ] Warm, calm, human-centered visuals.
- [ ] Pastel purple/lavender gradients, rounded cards/buttons, white space.
- [ ] Avoid SaaS dashboard look.
- [ ] Typography + components aligned with presentation.

## 6. Content & copy
- [ ] Hero text: "Wylacz ekran, wlacz uczucia".
- [ ] Values: anonimowosc, poufnosc, empatia, realni specjalisci, prostota.

## 7. QA & validation
- [ ] Basic smoke tests for auth and chat flows.
- [ ] Ensure anonymous chat leaves no visible history.
- [ ] Verify role middleware on protected routes.
