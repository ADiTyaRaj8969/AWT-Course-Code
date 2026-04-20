# Blog Backend

Express + MongoDB REST API for the blog app.

## Setup

```bash
cp .env.example .env   # fill in values
npm install
npm run dev
```

## Endpoints

### Auth
- `POST /api/auth/register` — body: `{ name, email, password }`
- `POST /api/auth/login` — body: `{ email, password }`

### Posts
- `GET /api/posts` — list all
- `GET /api/posts/:id` — single post
- `POST /api/posts` *(auth)* — body: `{ title, content }`
- `PUT /api/posts/:id` *(auth, owner only)*
- `DELETE /api/posts/:id` *(auth, owner only)*

Send `Authorization: Bearer <token>` for protected routes.
