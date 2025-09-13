# Inventory Manager

Modern inventory management demo with a Spring Boot (Java) backend and a React frontend. It supports simple stock operations and basic authentication flows backed by MongoDB.

## Features
- Stock management: list, add stock, reserve stock
- Basic auth flows: register, login, forgot/reset password
- REST API (JSON), CORS enabled for local dev
- React UI (Create React App) with a proxy to the backend

## Tech Stack
- Backend: Spring Boot 3, Java 17, Maven, Spring Data MongoDB, BCrypt
- Database: MongoDB
- Frontend: React (CRA), React Router, Tailwind (configured), Chart.js (optional components)

## Project Structure
- `src/main/java/...` — Spring Boot application (backend)
- `src/main/resources/application.properties` — backend config (MongoDB URI)
- `src/main/resources/static/index.html` — minimal in-app UI demo served by Spring Boot
- `inventory-manager-ui/` — React frontend (runs on port 3000 in dev)

## Prerequisites
- Java 17+
- Maven 3.9+ (or use the included `mvnw`/`mvnw.cmd` wrapper)
- Node.js 18+ and npm
- MongoDB running locally on `mongodb://localhost:27017`

If your MongoDB runs elsewhere, set the URI via either:
- Edit `src/main/resources/application.properties`, or
- Use env var: `SPRING_DATA_MONGODB_URI` (overrides the property)

## Getting Started

### 1) Start the backend (Spring Boot)
```bash
# From repository root
./mvnw spring-boot:run
# or
mvn spring-boot:run
```
Default backend port: `8080`.

On startup, the app seeds demo stock if the collection is empty and prints sample endpoints to the console.

### 2) Start the frontend (React)
```bash
cd inventory-manager-ui
npm install
npm start
```
The CRA dev server runs on `http://localhost:3000` and proxies API requests to `http://localhost:8080` (see `inventory-manager-ui/package.json` → `proxy`).

You can also use the minimal demo UI at `http://localhost:8080/` served directly by Spring Boot (`src/main/resources/static/index.html`).

## Configuration
- `src/main/resources/application.properties`
  - `spring.data.mongodb.uri` (default: `mongodb://localhost:27017/inventorydb`)
  - `spring.data.mongodb.database` (default: `inventorydb`)
- CORS: allowed origins are `http://localhost:3000` and `http://localhost:5173` (see `src/main/java/codinpad/WebConfig.java`).

## API Overview

Base URLs (dev):
- Backend: `http://localhost:8080`
- Frontend (CRA): `http://localhost:3000`

### Orders / Stock
- `GET /orders/stock` — list all stock items
- `POST /orders/addStock?productId={id}&qty={n}` — add units to available stock
- `POST /orders/reserveStock?productId={id}&qty={n}` — move units from available → reserved

Example:
```bash
curl "http://localhost:8080/orders/addStock?productId=P123&qty=10" -X POST
curl "http://localhost:8080/orders/reserveStock?productId=P123&qty=3" -X POST
curl http://localhost:8080/orders/stock
```

### Auth
- `POST /auth/register` — body: `{ "email", "password", "name" }`
- `POST /auth/login` — body: `{ "username", "password" }` → returns a demo token
- `POST /auth/forgot` — body: `{ "email" }` → returns a reset token (for demo)
- `POST /auth/reset` — body: `{ "token", "newPassword" }`

Notes:
- Passwords are hashed with BCrypt.
- Token handling is simplified for demo purposes (no full JWT stack).

## Frontend Integration
- The React app calls the backend using a relative base `"/orders"` during development (via CRA proxy).
- For production, either:
  - Build and serve the frontend from the backend (e.g., copy `inventory-manager-ui/build` into `src/main/resources/static`), or
  - Host the frontend separately and point it to the backend base URL.

Build the frontend:
```bash
cd inventory-manager-ui
npm run build
```

## Development Tips
- If you change MongoDB location, use `SPRING_DATA_MONGODB_URI` to avoid editing files.
- CORS origins can be updated in `src/main/java/codinpad/WebConfig.java`.
- The backend seeds example products (`P123`, `P456`, `P789`) on first run if the collection is empty.

## Scripts
- Backend tests: `mvn test`
- Backend run: `mvn spring-boot:run`
- Frontend start: `npm start` (inside `inventory-manager-ui`)
- Frontend build: `npm run build` (inside `inventory-manager-ui`)

## Troubleshooting
- 404s from the frontend in dev usually indicate the backend is not running on `8080` or the CRA proxy is misconfigured.
- MongoDB connection failures: confirm the URI and that MongoDB is listening locally.
- CORS errors: update allowed origins in `WebConfig`.

## License
Add your preferred license (e.g., MIT) here.

