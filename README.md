# Lab 5 — REST API (Printers)

CRUD через REST API на Node.js.

## Що зроблено
- backend: `server.js` (GET, POST, PUT, DELETE)
- frontend: `fetch` у `api.js`
- пошук і сортування на сервері (`?q=&sort=`)
- count — на клієнті (`reduce`)
- замість `localStorage` — HTTP-запити

## API

| Метод | URL |
|--------|-----|
| GET | `/api/printers` |
| GET | `/api/printers?q=hp&sort=price_desc` |
| GET | `/api/printers/:id` |
| POST | `/api/printers` |
| PUT | `/api/printers/:id` |
| DELETE | `/api/printers/:id` |

## Запуск

```bash
cd backend
node server.js
