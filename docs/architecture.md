# Kumbh Support — Architecture Overview

## System Overview
**Kumbh Support** is a pilgrim information and management system for **Sinhasth Kumbh Mela 2027 (Nashik & Trimbakeshwar)**.

- **Frontend:** React 18 (Vite, HTML5, CSS3, JavaScript) with built-in **English (`en`)**, **Marathi (`mr`)**, and **Hindi (`hi`)** support.
- **Backend:** Java 21 + Spring Boot 3.4 REST API, modularized by domain (`ghat`, `advisory`, `pilgrim`, `transport`, `accommodation`, `medical`).
- **Database:** Oracle 26ai Free (`localhost:1521/FREEPDB1`), schema `KUMBH_SUPPORT`, versioned via **Flyway** (`backend/src/main/resources/db/migration/`).

## Part 1 Scope
- Dedicated Oracle schema setup (`database/oracle/schema/00_create_user.sql`)
- Core Flyway migration (`V1__init_core.sql`) for:
  - `KS_GHATS` (Nashik & Trimbakeshwar ghats, capacity, live crowd status, snan status, amenities, coordinates)
  - `KS_SNAN_SCHEDULES` (2027 Parvani / Amrit / Shahi Snan dates, Nashik & Trimbakeshwar rituals, akhada windows)
  - `KS_ADVISORIES` (Active announcements, traffic/weather/safety alerts)
- Public REST APIs under `/api/v1/public/*` + OpenAPI/Swagger UI (`/swagger-ui.html`)
- React Portal with:
  - Top navigation + emergency helpline bar + EN/MR/HI language switcher
  - Home Page (2027 Countdown, Live Advisories banner, Quick Access cards, Nashik & Trimbakeshwar overview)
  - Ghats & Live Crowd Directory (filter by City: Nashik / Trimbakeshwar, Crowd Level, Open status)
  - Shahi Snan & Rituals Schedule (filter by City / Major Shahi Snan)
