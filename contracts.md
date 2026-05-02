# API Contracts — Elina Arora Portfolio (Vintage Maharani)

All routes are prefixed with `/api`. Frontend uses `process.env.REACT_APP_BACKEND_URL` and appends `/api`. MongoDB collections are scoped under the existing `DB_NAME` env.

## 1. Contact Messages — replaces mock localStorage in `Contact.jsx`

### POST `/api/contact`
Submit a new postcard / contact message.

Request JSON:
```
{
  "name": "string (1..120)",
  "email": "valid email",
  "message": "string (1..4000)"
}
```

Success 200 JSON:
```
{
  "id": "uuid",
  "name": "...",
  "email": "...",
  "message": "...",
  "created_at": "ISO 8601"
}
```

Errors:
- 400 if fields missing / invalid (Pydantic validation)

Frontend integration:
- `Contact.jsx` `onSubmit` → `axios.post(`${API}/contact`, form)`
- On success → toast + reset form
- Remove the localStorage `elina_messages` write
- On network error → toast with error message

### GET `/api/contact/messages`
List all messages (newest first). For Elina's own use; no auth in MVP.

Response: `[{ id, name, email, message, created_at }]`

Mongo collection: `contact_messages`
Schema: `{ id (uuid string), name, email, message, created_at (datetime utc) }`

---

## 2. Visitor Counter — replaces local `localStorage.elina_views` in `Hero.jsx`

### POST `/api/views/increment`
Idempotent per-session increment. Backend stores a single counter doc.

Response: `{ "views": <int> }`

### GET `/api/views`
Returns current count. `{ "views": <int> }`

Mongo collection: `site_stats`
Single document with `_id: "views"` and field `count: int`. Server uses `find_one_and_update` with `$inc: {count: 1}` and `upsert: True` to ensure atomic increment.

Frontend integration in `Hero.jsx`:
- On mount, call `POST /api/views/increment` → setViews(response.views)
- Remove localStorage logic entirely
- Fall back gracefully (show — if call fails)

---

## Mocked data still kept on frontend (no backend needed)
The following remain frontend-only because they are static portfolio content and don't need persistence:
- `profile`, `stats`, `tickerWords`, `projects`, `skills`, `press`, `education`, `navLinks`, `textures`

These live in `/app/frontend/src/mock.js` and stay there.

---

## Backend file additions
- Add Pydantic models `ContactCreate`, `ContactMessage`, `ViewsResponse` to `server.py`
- Add 4 routes under the existing `api_router`
- Use existing `db` motor client; no new dependencies
