# Kumbh Support — Sinhasth Kumbh Mela 2027 (Nashik & Trimbakeshwar)

A pilgrim information and management platform for **Sinhasth Kumbh Mela 2027** across **Nashik** and **Trimbakeshwar**.

## Tech Stack
- **Backend:** Java 21, Spring Boot 3.4, Spring Data JPA, Flyway (Oracle)
- **Frontend:** React 18 (Vite), HTML5, CSS3, JavaScript (EN / MR / HI)
- **Database:** Oracle 26ai Free (`localhost:1521/FREEPDB1`)

## Running Part 1 Locally

### 1. Oracle 26ai Free Setup (One-Time)
Run [00_create_user.sql](database/oracle/schema/00_create_user.sql) as `SYS` / `SYSTEM` against `FREEPDB1` to create the `KUMBH_SUPPORT` schema user.

### 2. Backend (Spring Boot)
```powershell
cd backend
# Optional env overrides (defaults match 00_create_user.sql and localhost:1521/FREEPDB1)
# $env:KUMBH_DB_URL="jdbc:oracle:thin:@//localhost:1521/FREEPDB1"
# $env:KUMBH_DB_USERNAME="kumbh_support"
# $env:KUMBH_DB_PASSWORD="KumbhSupport2027#"
mvn spring-boot:run
```
- API Base: `http://localhost:8080/api/v1/public`
- Swagger UI: `http://localhost:8080/swagger-ui.html`

### 3. Frontend (React + Vite)
```powershell
cd frontend
npm install
npm run dev
```
- App URL: `http://localhost:5173`
