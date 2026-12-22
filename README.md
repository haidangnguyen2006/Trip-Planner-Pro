# Trip Planner Pro

Ứng dụng lập kế hoạch chuyến đi (React + Vite + Express + PostgreSQL/Drizzle).

## Yêu cầu

- Node.js 20+
- PostgreSQL 16+

## Cài đặt

```bash
npm install
export DATABASE_URL="postgresql://postgres:postgres@localhost:5432/trip_planner"
npm run db:push
```

Hoặc copy `.env.example` và export các biến trong đó trước khi chạy.

## Chạy

```bash
# Development (port mặc định 5000, đổi bằng biến PORT)
npm run dev

# Production
npm run build
npm start
```

Mở http://localhost:5000

## Scripts

- `npm run dev` – chạy server development (Express + Vite HMR)
- `npm run build` – build client (`dist/public`) và server (`dist/index.cjs`)
- `npm start` – chạy bản production
- `npm run check` – kiểm tra TypeScript
- `npm run db:push` – đồng bộ schema Drizzle lên PostgreSQL

## Biến môi trường

| Biến | Mô tả |
| --- | --- |
| `DATABASE_URL` | Chuỗi kết nối PostgreSQL, ví dụ `postgresql://user:pass@localhost:5432/trip_planner` |
| `PORT` | Port server (mặc định `5000`) |
