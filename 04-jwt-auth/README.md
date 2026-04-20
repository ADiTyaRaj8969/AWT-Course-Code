# JWT Auth Demo

Minimal register/login flow using JSON Web Tokens, in-memory user store.

## Server (port 4000)

```bash
cd server
cp .env.example .env
npm install
npm run dev
```

Endpoints:
- `POST /api/register` — `{ email, password }` → returns token
- `POST /api/login` — `{ email, password }` → returns token
- `GET /api/profile` *(Bearer token required)* → decoded user

## Client (port 3000)

```bash
cd client
npm install
npm start
```

Token is stored in `localStorage` and sent on each protected request.
Users reset on server restart (in-memory store).
