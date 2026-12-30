# Daily Activity Tracker 🚀

![Java 21](https://img.shields.io/badge/Java-21-orange?style=for-the-badge&logo=openjdk&logoColor=white) ![Spring Boot](https://img.shields.io/badge/Spring_Boot-4.1.1-brightgreen?style=for-the-badge&logo=springboot&logoColor=white) ![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white) ![MySQL](https://img.shields.io/badge/MySQL-8.0-blue?style=for-the-badge&logo=mysql&logoColor=white) ![JWT and BCrypt](https://img.shields.io/badge/Security-JWT_%26_BCrypt-red?style=for-the-badge&logo=jsonwebtokens&logoColor=white) ![Google Gemini](https://img.shields.io/badge/AI-Google_Gemini-purple?style=for-the-badge&logo=google&logoColor=white)

Daily Activity Tracker is a full-stack productivity application designed to help users organize their daily tasks, monitor progress, build consistency, and receive AI-powered productivity guidance.

The application combines a **Spring Boot REST API** with a **React frontend**, using MySQL for persistent data storage and Google Gemini for AI-powered coaching.

The project focuses on practical full-stack development, secure backend architecture, clean user interfaces, reliable database operations, and responsible AI integration.

---

## 🏛️ Architecture Highlights

- **Full-stack architecture:** React frontend communicates with a Spring Boot REST API.
- **Layered backend:** Separates controllers, services, repositories, entities, DTOs, security, and exception handling.
- **JWT authentication:** Stateless authentication using JSON Web Tokens and BCrypt password hashing.
- **User-specific data access:** Task operations enforce ownership based on the authenticated user.
- **Database migrations:** Flyway manages versioned database schema changes.
- **Server-side AI integration:** Gemini API calls are handled by the backend, keeping API keys out of frontend code.
- **Bounded AI context:** Uses recent task history and a prompt-size budget to control AI input.
- **AI usage protection:** Database-backed daily quotas control per-user and global Gemini API usage.
- **Automated testing:** JUnit, Mockito, and Spring Boot Test cover backend logic and important application workflows.

---

## 🚀 Features

### Backend — Implemented

#### User Authentication

- User signup and login.
- BCrypt password hashing.
- JWT generation and authentication.
- Duplicate email handling.
- Protected endpoints requiring authentication.

#### Daily Task Management

- Create, retrieve, update, and delete tasks.
- Store task dates, descriptions, and completion status.
- Enforce user-specific task access.
- Validate incoming task requests.

#### Progress Analytics

- Calculate total and completed tasks.
- Calculate completion rate and daily progress.
- Track productivity streaks.

#### Daily Quote Engine

- Store and retrieve motivational quotes.
- Maintain a shared daily quote.
- Generate the daily quote through scheduled processing.
- Ensure today's quote is available when the application starts.

#### AI Productivity Coach

- Integrate Google Gemini through the backend.
- Generate structured coaching responses containing:
  - `summary`
  - `feedback`
  - `suggestion`
  - `motivation`
- Use productivity statistics and recent task history as AI context.
- Handle AI provider errors and malformed responses.
- Keep Gemini configuration optional so the backend can start without an API key.

#### AI Usage Quotas

- Configurable per-user and global daily request limits.
- Atomic database quota reservation.
- Transactional reservation to prevent partial quota consumption when reservation fails.
- Persistent quota tracking.
- Daily quota reset based on the configured `Asia/Kolkata` time zone.

#### Testing and Reliability

- Automated tests for authentication, task management, progress calculations, AI coaching, and quota behavior.
- Mocked AI dependencies to test failure scenarios without making real Gemini API calls.
- Integration tests for database-backed quota behavior and transaction rollback.

### Frontend — Integrated

The React frontend uses a warm, minimal dashboard theme and React Router for client-side navigation.

#### Implemented UI

- Responsive application shell with a sidebar on larger screens and bottom navigation on phones, plus phone safe-area support and readable touch targets.
- Fluidly scaled sidebar branding and focus timer with pause, resume, and reset controls.
- Dashboard with task counts, completion rate, streak, and today's tasks.
- My Tasks page with backend-backed create, edit, complete, delete, search, pagination, and newest-first ordering.
- Calendar page with month navigation, task counts per date, and a selected-day task list.
- Analytics page with backend progress metrics, a 7-day completion chart, and a month-to-date activity line chart.
- AI Coach page connected to the backend, showing summary, feedback, suggestion, and motivation.
- Settings page for local timer and page-size preferences, plus the current theme display.
- Login and signup screens with client-side form validation and password visibility controls.
- Task UI fields match the backend contract: `id`, `date`, `taskDescription`, and `completed`.
- Task dates are limited to today or earlier, and descriptions are limited to 500 characters to match backend validation.

#### Frontend Integration

- Task, progress, daily quote, and AI Coach data load from protected backend endpoints. Settings preferences remain stored on the device.
- Login and signup use the Spring Boot authentication endpoints. The frontend stores the JWT and sends it as a bearer token for protected API requests.
- During development, Vite proxies `/api` requests to `http://localhost:8080`, avoiding browser-origin mismatch between `localhost` and `127.0.0.1`.
- The daily quote appears on the Dashboard, and AI Coach requests are sent only when the user clicks Get coaching.
- The backend does not currently store task categories, tags, priorities, or future due dates, so the frontend does not depend on those fields.

#### Integration Notes

- The Vite development proxy removes the browser Origin header on proxied API calls; production origins must be configured explicitly.
- Signup returns a user profile but no JWT. The frontend should sign the user in after signup, or the backend contract would need a deliberate change.
- Protected task, progress, daily quote, and AI Coach requests include the login JWT in the `Authorization: Bearer <token>` header.

#### Remaining Work

- Consider moving JWT storage from `localStorage` to an `HttpOnly` cookie with CSRF protection for stronger browser-side token protection.
- Add an automated authenticated end-to-end test suite for login, protected routes, task workflows, daily quote, progress, and AI Coach. The current browser walkthrough is a manual smoke check, not an automated test.
- Configure deployment-specific API and CORS origins, production secrets, and hosting before release.



---

## 🎨 Design Direction

The frontend follows a warm, minimal design philosophy intended to make daily productivity tracking feel simple and comfortable.

The visual direction uses:

- Warm cream backgrounds.
- Soft beige sidebar surfaces.
- Sage-green accents.
- Muted earthy colors for cards and icons.
- Clean typography and consistent spacing.

The goal is to keep the interface organized and easy to use without unnecessary visual distractions.

---

## 🛡️ AI Coach Quota Policy

The AI Coach uses daily limits to control API usage and help prevent excessive requests.

| Limit                |        Default |
| -------------------- | -------------: |
| Per-user daily limit |     5 requests |
| Global daily limit   |   100 requests |
| Quota time zone      | `Asia/Kolkata` |

### Quota Reservation Behavior

- Quota is reserved before sending a request to Gemini.
- Requests rejected before quota reservation do not consume a reservation.
- Once reserved, a quota is not automatically refunded if Gemini fails, times out, or returns an error.
- This accounts for cases where Gemini may have received or processed the request even if the backend did not receive a successful response.
- User and global quota reservations are handled transactionally.
- If global quota reservation fails, the preceding user reservation is rolled back.

Quota limits and the time zone are configurable through application properties.

---

## 🛠️ Technology Stack

| Category            | Technology                       |
| ------------------- | -------------------------------- |
| Backend Language    | Java 21                          |
| Backend Framework   | Spring Boot 4.1.1                |
| Frontend Library    | React 19                         |
| Frontend Build Tool | Vite                             |
| Frontend Language   | JavaScript                       |
| UI Icons            | Lucide React                     |
| API Architecture    | REST APIs                        |
| Security            | Spring Security, JWT, BCrypt     |
| Database            | MySQL 8                          |
| Persistence         | Spring Data JPA, Hibernate       |
| Database Migrations | Flyway                           |
| Validation          | Jakarta Bean Validation          |
| JSON Processing     | Jackson                          |
| AI Integration      | Google GenAI Java SDK, Gemini    |
| Testing             | JUnit, Mockito, Spring Boot Test |
| Build Tool          | Maven                            |
| API Testing         | Postman                          |
| Version Control     | Git and GitHub                   |

---

## 📁 Project Structure

```text
activity-tracker/
│
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/example/activitytracker/
│   │   │   │   ├── config/
│   │   │   │   ├── controller/
│   │   │   │   ├── DTO/
│   │   │   │   ├── exception/
│   │   │   │   ├── model/
│   │   │   │   ├── repository/
│   │   │   │   ├── security/
│   │   │   │   ├── service/
│   │   │   │   └── util/
│   │   │   └── resources/
│   │   │       ├── application.properties
│   │   │       └── db/migration/
│   │   └── test/
│   ├── pom.xml
│   └── mvnw
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── data/
│   │   ├── pages/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── AppRoutes.jsx
│   │   ├── App.css
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## 🔌 API Endpoints

Base URL:

```text
http://localhost:8080
```

| Method | Endpoint           | Description                             |
| ------ | ------------------ | --------------------------------------- |
| POST   | `/api/auth/signup` | Register a user                         |
| POST   | `/api/auth/login`  | Login and receive a JWT                 |
| GET    | `/api/tasks`       | Retrieve the authenticated user's tasks |
| GET    | `/api/tasks/{id}`  | Retrieve a task                         |
| POST   | `/api/tasks`       | Create a task                           |
| PUT    | `/api/tasks/{id}`  | Update a task                           |
| DELETE | `/api/tasks/{id}`  | Delete a task                           |
| GET    | `/api/progress`    | Retrieve productivity statistics        |
| GET    | `/api/daily-quote` | Retrieve today's motivational quote     |
| GET    | `/api/ai-coach`    | Generate AI productivity coaching       |

### Task API Contract

Task create and update requests use the same fields:

```json
{
  "date": "2026-12-18",
  "taskDescription": "Review project notes",
  "completed": false
}
```

- `date` is required and cannot be in the future.
- `taskDescription` is required, cannot be blank, and is limited to 500 characters.
- `completed` is a boolean; new tasks default to `false` in the frontend.
- The authenticated user is assigned by the backend; clients should not send `userId`.
- `GET /api/tasks` accepts `page` (default `0`) and `size` (default `10`, maximum `100`) and returns a paginated response ordered by task ID ascending.
- Task responses contain `id`, `date`, `taskDescription`, and `completed`.

Protected endpoints require a valid JWT in the Authorization header:

```http
Authorization: Bearer <your_jwt_token>
```

---

## 🚦 HTTP Status Codes

| Status                      | Meaning                                        |
| --------------------------- | ---------------------------------------------- |
| `200 OK`                    | Request completed successfully                 |
| `201 Created`               | Resource created successfully                  |
| `204 No Content`            | Resource deleted successfully                  |
| `400 Bad Request`           | Invalid request or validation failure          |
| `401 Unauthorized`          | Missing or invalid authentication              |
| `403 Forbidden`             | Access denied                                  |
| `404 Not Found`             | Resource not found                             |
| `409 Conflict`              | Conflict, such as duplicate email registration |
| `429 Too Many Requests`     | AI quota exceeded or upstream rate limit       |
| `500 Internal Server Error` | Unexpected server-side failure                 |
| `502 Bad Gateway`           | Invalid or unsuccessful upstream response      |
| `503 Service Unavailable`   | AI service temporarily unavailable             |

Supported errors use a structured JSON response.

---

## ⚙️ Local Setup and Installation

### Prerequisites

- Java 21 or compatible JDK.
- Maven.
- MySQL 8.
- Node.js and npm.
- Google Gemini API key (optional; required for AI Coach functionality).

### 1. Clone the Repository

```bash
git clone https://github.com/ShadowNode12/activity-tracker.git
cd activity-tracker
```

### 2. Create the MySQL Database

```sql
CREATE DATABASE activitytracker;
```

Flyway manages the schema migrations when the backend application starts.

### 3. Configure Environment Variables

The backend uses environment variables for database credentials and JWT configuration.

For Windows Command Prompt:

```bat
set DB_USERNAME=your_mysql_username
set DB_PASSWORD=your_mysql_password
set JWT_SECRET=your_base64_encoded_jwt_secret
set GEMINI_API_KEY=your_gemini_api_key
```

- Use your own MySQL credentials.
- Configure a strong Base64-encoded JWT secret.
- `GEMINI_API_KEY` is optional for application startup.
- Keep real credentials and API keys out of source control.

These commands configure variables for the current terminal session. Start the backend from that same terminal.

### 4. Run the Backend

Open a terminal in the backend directory:

```bash
cd backend
mvn spring-boot:run
```

The backend starts at:

```text
http://localhost:8080
```

### 5. Run the Frontend

Open another terminal in the frontend directory:

```bash
cd frontend
npm install
npm run dev
```

Vite starts the frontend development server, normally at:

```text
http://localhost:5173
```

### 6. Run Backend Tests

From the backend directory:

```bash
mvn clean test
```

The test suite includes unit tests and database-backed integration tests. Configure the test database as required by the test profile.

### 7. Package the Backend

```bash
mvn package
```

The executable Spring Boot JAR is generated under:

```text
target/activitytracker-0.0.1-SNAPSHOT.jar
```

Run the packaged application:

```bash
java -jar target/activitytracker-0.0.1-SNAPSHOT.jar
```

---

## 🧪 Backend Verification

The backend was previously verified with:

- **41 automated tests passing**.
- Successful Maven packaging.
- Successful executable JAR startup.
- Spring Boot running on port `8080`.
- Flyway migrations applied successfully during application startup.

These results describe the previous backend verification checkpoint; they do not represent a newly executed test run.

## 🧩 Frontend Verification

The latest local frontend checks completed successfully:

- `npm run lint`
- `npm run build`

The browser workflows listed below have been manually smoke checked. An automated browser end-to-end suite is not configured yet.

## 🔎 Manual Integration Check

The integrated application was manually checked in the browser after the backend and frontend were running:

- Signed in successfully and confirmed the account name appeared in the app.
- Opened the Dashboard and confirmed the daily quote loaded.
- Opened My Tasks and confirmed past tasks were locked against completion changes. Opened the delete confirmation and chose **Keep task**, leaving the task list unchanged.
- Opened Calendar and Analytics and confirmed task dates and activity charts rendered.
- Requested AI coaching and confirmed the response displayed its summary, feedback, suggestion, and motivation. The response took about 16 seconds in this check.
- Signed out and confirmed that opening `/tasks` redirected to `/login`.
- No project files or user tasks were changed during this browser walkthrough.

This is a manual smoke check. It confirms the observed local flows but does not replace automated end-to-end coverage or production deployment verification.

---

## 📌 Project Status and Roadmap

The backend implementation includes authentication, task management, progress analytics, daily quotes, AI coaching, AI quota enforcement, and automated testing.

The frontend includes Dashboard, My Tasks, Calendar, Analytics, AI Coach, Settings, Login, and Signup routes. Authentication, task data, progress, daily quotes, and AI coaching are connected to the backend. Settings preferences remain device-local.

### Upcoming Milestones

- Improve browser token protection with an HttpOnly cookie and CSRF strategy.
- Automate the authenticated browser workflows currently covered by a manual smoke check.
- Configure production API origins and secrets, deploy the application, and verify the hosted flows.
- Keep settings preferences device-local unless a backend settings feature is added later.
- Add Swagger / OpenAPI documentation.

---

## 👤 Author

**ShadowNode12**

- GitHub: [@ShadowNode12](https://github.com/ShadowNode12)
- Repository: [Daily Activity Tracker](https://github.com/ShadowNode12/activity-tracker)

---

*This project is under active development.*
