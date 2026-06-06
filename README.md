# Team Dinner Order API

A Node.js + Express backend for managing team dinner orders. Data is stored in memory (no database).

## Setup

```bash
npm install
```

## Run

```bash
node serverfile.js
```

The server listens on the port defined in `.env` (default: `3000`).

## API Endpoints

### GET /api/menu

Returns the full menu with order counts for each dish.

**Example:**

```bash
curl http://localhost:3000/api/menu
```

**Sample response:**

```json
[
  { "code": "D001", "name": "کباب کوبیده", "orderCount": 0 },
  { "code": "D002", "name": "جوجه کباب", "orderCount": 0 },
  { "code": "D003", "name": "قورمه سبزی", "orderCount": 0 },
  { "code": "D004", "name": "زرشک پلو با مرغ", "orderCount": 0 },
  { "code": "D005", "name": "جوجه ترش", "orderCount": 0 },
  { "code": "D006", "name": "فسنجون", "orderCount": 0 },
  { "code": "D007", "name": "ته چین گوشت", "orderCount": 0 },
  { "code": "D008", "name": "ته چین مرغ", "orderCount": 0 }
]
```

### POST /api/order

Places an order for a team member. Each member can order only once.

**Request body:**

```json
{
  "memberCode": "M001",
  "dishCode": "D001"
}
```

**Example:**

```bash
curl -X POST http://localhost:3000/api/order \
  -H "Content-Type: application/json" \
  -d "{\"memberCode\":\"M001\",\"dishCode\":\"D001\"}"
```

**Success response (201):**

```json
{ "success": true }
```

**Error — duplicate order (400):**

```json
{
  "error": "این کاربر قبلاً سفارش ثبت کرده است",
  "code": "DUPLICATE_ORDER"
}
```

**Error — invalid dish (400):**

```json
{
  "error": "کد غذا در منو وجود ندارد",
  "code": "DISH_NOT_FOUND"
}
```
