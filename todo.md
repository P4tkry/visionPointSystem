# VisionPoint - TODO

## 0. Repo & setup
- [x] Confirm project structure, add base folders (`app/`, `prisma/`, `src/` if needed).
- [x] Configure Next.js (App Router) with TypeScript.
- [x] Configure Prisma + SQLite and init schema.

## 1. Data models (Prisma)
- [x] `User` model with required fields and roles (USER | THERAPIST | ADMIN).
- [x] Enforce exactly one ADMIN (app logic + migration checks if needed).
- [x] `TherapistProfile` with required `specialization`.
- [x] `Chat` with optional `userId` and `therapistId`.
- [x] `Message` with `senderType` and optional `senderUserId`.

## 2. Auth & security
- [x] Password hashing (argon2/bcrypt).
- [x] Auth flow (session or JWT).
- [x] Middleware RBAC enforcing 3 roles.
- [x] Access control to chat participants only.

## 3. WebSocket chat
- [x] WebSocket server setup (rooms by `chatId`).
- [x] Reconnect handling.
- [x] Participant validation and authorization.
- [x] Anonymous chat (no history in UI).
- [x] Logged-in chat with full history.

## 4. User flows & pages (Next.js)
- [x] Landing page hero with CTA + values.
- [x] Landing page refresh (stronger hero, layout polish).
- [x] Anonymous chat flow: therapist selection -> chat.
- [x] Auth pages (register/login).
- [ ] User dashboard with chat history and start new chat.
- [x] Therapist dashboard (if needed for availability).
- [x] Admin tools: list users + one-click promote flow.
- [x] Global navbar with login/profile state.

## 5. UI/UX styling (per spec)
- [x] Warm, calm, human-centered visuals.
- [x] Pastel purple/lavender gradients, rounded cards/buttons, white space.
- [x] Avoid SaaS dashboard look.
- [x] Typography + components aligned with presentation.

## 6. Content & copy
- [x] Hero text: "Wylacz ekran, wlacz uczucia".
- [x] Values: anonimowosc, poufnosc, empatia, realni specjalisci, prostota.

## 7. QA & validation
- [x] Basic smoke tests for auth and chat flows.
- [x] Ensure anonymous chat leaves no visible history.
- [x] Verify role middleware on protected routes.
- [x] Add remaining e2e tests (admin list, navbar, waiting screen).
- [x] Client-side form validation with Formik.
