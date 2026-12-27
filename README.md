# Product API

A product CRUD API built with Express.js and in-memory storage. Data resets when the server restarts.

## Run it

Requires Node.js 20 or later.

```bash
npm install
npm start        # http://localhost:3000 (set PORT to change it)
npm run dev      # restarts on file changes, which also clears the data
npm test
```

## Endpoints

| Method | Path            | Action                      | Success | Errors   |
| ------ | --------------- | --------------------------- | ------- | -------- |
| POST   | `/products`     | Create a product            | 201     | 400      |
| GET    | `/products`     | Get all products            | 200     |          |
| GET    | `/products/:id` | Get a product by ID         | 200     | 404      |
| PUT    | `/products/:id` | Update only the fields sent | 200     | 400, 404 |
| DELETE | `/products/:id` | Delete a product            | 200     | 404      |

## Product fields

All fields are required when creating a product.

| Field   | Type              |
| ------- | ----------------- |
| `make`  | non-empty string  |
| `model` | non-empty string  |
| `year`  | whole number      |
| `price` | number, 0 or more |

The server sets `id`. Unknown fields are ignored. The server starts with two sample products.

## Examples

```bash
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -d '{"make":"Kia","model":"Rio","year":2020,"price":9000}'

curl http://localhost:3000/products

curl http://localhost:3000/products/1

curl -X PUT http://localhost:3000/products/1 \
  -H "Content-Type: application/json" \
  -d '{"price":17500}'

curl -X DELETE http://localhost:3000/products/1
```

Errors look like this:

```json
{ "message": "price must be a number, 0 or more" }
```
