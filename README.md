# Service Auto App

Service Auto App is an academic full-stack web application for managing an automotive service. It was built as a database project and demonstrates how clients, vehicles, invoices, and parts can be organized in a simple service workflow.

This project is not production-ready.

## Features

- Manager dashboard with global service statistics
- Client dashboard with personal summary cards
- Client management for the manager role
- Vehicle management for both manager and client accounts
- Parts inventory browsing and part ordering for clients
- Invoice listing, filtering, and invoice details view
- Simple client registration and login flow for the academic demo

## Tech Stack

- React
- TypeScript
- Vite
- Axios
- React Router
- Node.js
- Express.js
- MySQL
- Tailwind CSS

## Project Structure

- `src` - React frontend source code
- `server` - Express backend and MySQL connection
- `database` - Clean SQL schema and seed scripts for import
- `screenshots` - Application screenshots used in this README
- `script01.sql`, `update_parola.sql`, `update_date.sql`, `update_date2.sql`, `update_date3.sql` - Legacy SQL scripts kept for reference and expanded demo imports

## Database Overview

The database models a small service workflow with the following entities:

- `CLIENT` stores customer data and login credentials for the demo application
- `MASINA` stores vehicles owned by clients
- `FACTURA` stores invoice headers linked to both a client and a vehicle
- `PIESA` stores spare parts and current stock
- `LISTA_FACTURA` stores invoice line items and connects invoices to parts

Primary keys and foreign keys are defined in the schema so the relationships stay consistent across clients, vehicles, invoices, and part lists.

## Environment Variables

Create local `.env` files from the example files before running the application.

Frontend `.env`:

```bash
VITE_API_URL=http://localhost:3001
VITE_MANAGER_USERNAME=manager-demo
VITE_MANAGER_PASSWORD=change-me-local-demo
```

Backend `server/.env`:

```bash
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password_here
DB_NAME=service_auto
PORT=3001
```

## Installation

1. Open a terminal in `service-auto-app` and install the frontend dependencies:

```bash
npm install
```

2. Open a second terminal in `service-auto-app/server` and install the backend dependencies:

```bash
npm install
```

3. Create the local `.env` files using the values from `.env.example`.

4. Import the database scripts into MySQL.

5. Start the backend server.

6. Start the frontend development server.

## SQL Execution Order

Recommended clean import order:

1. `database/schema.sql`
2. `database/seed.sql`

If you want the extended legacy demo dataset, run these scripts in this exact order because their inserted IDs depend on previous rows:

1. `script01.sql`
2. `update_parola.sql`
3. `update_date.sql`
4. `update_date2.sql`
5. `update_date3.sql`

The legacy scripts are kept because they contain the original incremental data flow and ad hoc queries from the project development stage.

## Running the Application

### Backend

From `service-auto-app/server`:

```bash
node index.js
```

The API runs on `http://localhost:3001` by default.

### Frontend

From `service-auto-app`:

```bash
npm run dev
```

The frontend runs on `http://localhost:5173` by default.

### Production Build

From `service-auto-app`:

```bash
npm run build
```

## Screenshots

### Login
![Login](service-auto-app/screenshots/login.png)

### Manager Dashboard
![Manager Dashboard](service-auto-app/screenshots/dashboard.png)

### Client Management
![Client Management](service-auto-app/screenshots/clients.png)

### Vehicle Management
![Vehicle Management](service-auto-app/screenshots/vehicles.png)

### Invoice Management
![Invoice Management](service-auto-app/screenshots/invoices.png)

### Parts and Inventory Management
![Parts and Inventory Management](service-auto-app/screenshots/parts.png)


## Project Limitations

- This is an academic project, not a production deployment.
- Authentication is intentionally simplified for the demo flow.
- Password handling is basic and should be hardened before real-world use.
- There are no automated tests or migration tooling in the current version.

## Future Improvements

- Add password hashing and stronger authentication
- Add server-side validation and structured error responses
- Introduce automated tests for frontend and backend flows
- Move database initialization to migration scripts
- Add pagination and better filtering for large datasets
- Replace the demo login with a proper role-based authentication system

## Author

- Author: Alin-Andrei Bărbuceanu
- GitHub: andreibarbuceanu
- LinkedIn: alin-andrei-barbuceanu-96a473388
