# PS030 Spring Boot backend (database read-only starter)

This is a separate Java 21 / Spring Boot 3.5 Maven project. It reads the **existing** PostgreSQL `Destination` table created by Prisma. It does not delete or migrate anything. Do not remove your Next.js frontend.

## Run in Spring Tool Suite (STS) on Windows

1. Install JDK 21, Spring Tool Suite 4, and PostgreSQL.
2. Extract this ZIP.
3. STS > File > Import > Maven > Existing Maven Projects > Browse to this folder > Finish.
4. From the STS terminal or Windows Command Prompt, set your local database password for **that session**:
   ```bat
   set DB_PASSWORD=YOUR_ACTUAL_PASSWORD
   ```
   Then, in the **same terminal**, run `mvn spring-boot:run` (requires Maven installed).
5. **STS Run As > Spring Boot App alternative:** add an environment variable `DB_PASSWORD` to Run > Run Configurations > Spring Boot App > Environment. Then launch. Do not put credentials into tracked `application.properties`.
6. Check:
   - http://localhost:8080/api/health
   - http://localhost:8080/api/health/database
   - http://localhost:8080/api/destinations

The database health endpoint should report the count of records already seeded by Phase 2 (`npm run db:seed`).

## Two programs
- React frontend (existing Phase 2 / Phase 3 project): `npm run dev` => http://localhost:3000
- Java backend (this project): `mvn spring-boot:run` or STS Run As => http://localhost:8080

CORS allows localhost:3000. For a basic browser test from the frontend, `fetch('http://localhost:8080/api/destinations')` should return a JSON array.

IMPORTANT: The existing React pages still use their own Next.js APIs / hardcoded locations. These files do not automatically switch the whole frontend to Spring Boot. The next migration step is to update those frontend calls and remove the old Prisma/auth APIs *after* the Spring equivalents are tested. This archive does not yet implement registration, login, bookings, payments, or live supplier reservations.
