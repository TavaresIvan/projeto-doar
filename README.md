# Projeto Doar

![PHP](https://img.shields.io/badge/PHP-%5E8.2-777BB4?style=flat-square&logo=php&logoColor=white)
![Laravel](https://img.shields.io/badge/Laravel-12-FF2D20?style=flat-square&logo=laravel&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black)
![Inertia.js](https://img.shields.io/badge/Inertia.js-2.0-9553E9?style=flat-square&logo=inertia&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-18-4169E1?style=flat-square&logo=postgresql&logoColor=white)

**Projeto Doar** is a full-stack community volunteering platform that connects citizens in need (**Beneficiaries**) with **Volunteers** offering pro-bono services—streamlining request triage, matching, real-time coordination, and verified on-site delivery.

It replaces fragmented, ad-hoc community outreach with a structured workflow combining asynchronous social-vulnerability scoring, WebSocket messaging, and cryptographically signed QR code check-ins.

---

## Preview

| Authentication | Impact Dashboard |
| :---: | :---: |
| ![Login Preview](docs/image-login.png) | ![Dashboard Preview](docs/image-dashboard.png) |

| Request Management & QR Check-In | Real-Time Coordination Chat |
| :---: | :---: |
| ![Appointments Preview](docs/image-appointments.png) | ![Real-Time Chat Preview](docs/image-chat.png) |

---

## Key Features

- **Role-Based Registration & Brazilian CPF Validation**: Supports distinct **Beneficiary** (`recipient`) and **Volunteer** (`volunteer`) profiles backed by PHP enums, complete with algorithmic CPF check-digit validation (`App\Rules\Cpf`), uniqueness checks, rate-limited authentication, password resets, email verification, and profile management.
- **Categorized Service Requests**: Beneficiaries submit structured help requests across seeded service categories (Health & Wellness, Legal Aid, Education, Home Maintenance, Tech Support, General Support) with urgency levels (`low`, `medium`, `high`), estimated hours, and full address details persisted atomically inside a database transaction.
- **Asynchronous Vulnerability Scoring & Government API Integration**: Submitting a request dispatches a queued background job (`ProcessServiceRequestVulnerability`) that queries four endpoints of Brazil's federal *Portal da Transparência* API concurrently (`Bolsa Família`, `BPC`, `PETI`, and `Auxílio Emergencial`) and calculates a weighted priority score combining external social indicators (40%), declared income (20%), urgency (20%), waiting time (20%), and strike penalties.
- **Opportunities Wall & Matching**: Volunteers browse open (`pending`) community requests displaying priority badges, category, neighborhood/city, and estimated time commitment, then claim a request to transition it into an active (`matched`) engagement with safeguards against duplicate or self-matching.
- **Appointment Lifecycle Management**: Unified management dashboard for both roles featuring client-side search (by title or location), status filter tabs, date/time scheduling modals, cancellation, and reactivation.
- **Real-Time Private Chat with Unread Tracking**: Post-match 1-to-1 chat powered by Laravel Reverb and Laravel Echo over authorized private WebSocket channels, featuring instant message delivery, automatic read-receipt updates (`read_at`), and live unread message counters on the appointments list.
- **Cryptographically Signed QR Code Check-In**: Matched and scheduled appointments generate a 24-hour temporary signed URL rendered as an in-app QR code (`qrcode.react`). Volunteers scan the beneficiary's code on-site to validate and mark the service as `completed`—without requiring authentication on the scanning device while preventing URL tampering.
- **Bidirectional Post-Service Ratings**: Completed appointments unlock a 1–5 star rating and comment modal for both the volunteer and the beneficiary, tracking per-user evaluation status to prevent duplicate submissions.
- **Role-Aware Impact Dashboard**: Displays contextual quick actions, request counts, community impact metrics (hours donated and distinct beneficiaries helped), and upcoming scheduled appointments.

---

## Tech Stack

### Backend
- **PHP** `^8.2`
- **Laravel** `^12.0`
- **Inertia.js Laravel Adapter** (`inertiajs/inertia-laravel`) `^2.0`
- **Laravel Reverb** (`laravel/reverb`) `^1.0` — first-party WebSocket server
- **Laravel Sanctum** (`laravel/sanctum`) `^4.0`
- **Tightenco Ziggy** (`tightenco/ziggy`) `^2.0` — Laravel named routes in JavaScript
- **Laravel Breeze** (`laravel/breeze`) `^2.3` — authentication scaffolding

### Frontend
- **React** `^18.2.0` (`react`, `react-dom`)
- **Inertia.js React** (`@inertiajs/react`) `^2.0.0`
- **Vite** `^7.0.7` (`laravel-vite-plugin` `^2.0.0`, `@vitejs/plugin-react` `^4.2.0`)
- **Tailwind CSS** `^3.2.1` (`@tailwindcss/forms` `^0.5.3`, `tailwindcss-animate` `^1.0.7`, `tailwind-merge` `^3.7.0`, `class-variance-authority` `^0.7.1`, `clsx` `^2.1.1`)
- **UI Primitives & Icons**: shadcn/ui (`new-york` style), Radix UI (`@radix-ui/react-slot` `^1.5.0`, `@radix-ui/react-separator` `^1.2.0`), Headless UI (`@headlessui/react` `^2.0.0`), Lucide React (`lucide-react` `^0.562.0`)
- **Real-Time & Utilities**: `laravel-echo` `^2.3.4`, `@laravel/echo-react` `^2.3.3`, `pusher-js` `^8.5.0`, `qrcode.react` `^4.2.0`, `axios` `^1.11.0`

### Database & Caching
- **PostgreSQL** `18` (`postgres:18-alpine` via Docker Compose) — primary relational database
- **SQLite** — supported for lightweight local development
- **Redis** (`redis:alpine`) — cache, queue, and Reverb scaling backend

### Infrastructure & Developer Tooling
- **Docker / Laravel Sail** (`laravel/sail` `^1.41`, PHP 8.5 runtime container)
- **Mailpit** (`axllent/mailpit:latest`) — local SMTP inspection
- **PHPUnit** `^11.5.3` & **Mockery** `^1.6`
- **Laravel Pint** `^1.24` (code formatting) & **Laravel Pail** `^1.2.2` (log tailing)

---

## Architecture & Engineering Highlights

- **Server-Driven SPA Monolith (Laravel + Inertia.js + React)**: Routing, authorization, and initial data hydration live in Laravel controllers (`routes/web.php`), rendering React page components (`resources/js/Pages/**`) directly through Inertia.js. This avoids maintaining a duplicated REST API and client-side router while keeping full SPA transitions and Vite asset prefetching (`Vite::prefetch(concurrency: 3)`).
- **Decoupled Service Layer & Domain Modeling**: Controllers delegate business rules to dedicated services (`AppointmentService`, `AddressService`, `UserService`, `RatingService`, `VulnerabilityService`), Form Request classes (`StoreUserRequest`, `StoreAppointmentRequest`, `StoreRatingRequest`), and custom validation rules (`App\Rules\Cpf`). Domain states are strongly typed using backed PHP enums (`AppointmentStatus`, `ProfileType`) cast directly on Eloquent models.
- **Concurrent External API Fetching on Queues**: Rather than blocking request submission on slow government API calls, `BeneficiaryRequestController::store` wraps address + appointment creation in `DB::transaction` and dispatches `ProcessServiceRequestVulnerability` (`$tries = 3`). Inside `VulnerabilityService`, Laravel's `Http::pool()` dispatches four *Portal da Transparência* HTTP requests in parallel with defensive JSON validation, a 30-day sync TTL (`gov_synced_at`), and graceful fallback to `0.0` on network or API failures.
- **Private WebSocket Messaging with Graceful Degradation**: `MessageSent` implements `ShouldBroadcastNow` over `PrivateChannel('chat.{appointmentId}')`. Channel authorization in `routes/channels.php` strictly restricts subscriptions to the appointment's `recipient_id` or `volunteer_id`, mirrored by `403` ownership checks in `ChatController`. Broadcast calls are wrapped in a `try/catch` block so chat persistence remains resilient even if Reverb is temporarily offline. React components (`Chat/Show.jsx`, `Appointments/Index.jsx`) subscribe and tear down Echo listeners inside `useEffect` cleanup hooks, deduplicating self-authored events and updating `read_at` via Axios.
- **Tamper-Proof QR Check-In via Signed Routes**: Each `Appointment` appends a dynamically generated `checkin_url` backed by `URL::temporarySignedRoute('appointments.checkin', now()->addHours(24), ...)`. The endpoint is protected by Laravel's `signed` middleware, guaranteeing cryptographic integrity and expiration while allowing idempotent completion from any mobile QR scanner without requiring an authenticated session.
- **Relational Schema & Integrity Safeguards**: Normalized tables (`users`, `addresses`, `categories`, `appointments`, `messages`, `ratings`, `strikes`) enforce foreign-key integrity, soft deletes on core entities, an indexed `vulnerability_score` column for priority querying, and a strike-tracking model (`User::isBanned()` threshold of 3 strikes) factored directly into priority scoring.
- **Design System**: Semantic CSS custom-property tokens (`resources/css/app.css` + `tailwind.config.js`) define neutral slate surfaces, domain status colors, and dark-mode variables consumed consistently across shadcn/ui and custom React components.

---

## Getting Started (Local Setup)

### Option A: Docker / Laravel Sail (Recommended)

This setup provisions PHP, PostgreSQL 18, Redis, and Mailpit using [`compose.yaml`](compose.yaml).

1. **Clone the repository and create your environment file:**
   ```bash
   git clone https://github.com/TavaresIvan/projeto-doar.git projeto-doar
   cd projeto-doar
   cp .env.example .env
   ```

2. **Install PHP dependencies:**
   ```bash
   composer install
   ```

3. **Configure `.env` for PostgreSQL, Redis, Reverb, and optional external API access:**
   ```env
   APP_NAME="Projeto Doar"
   APP_URL=http://localhost

   DB_CONNECTION=pgsql
   DB_HOST=pgsql
   DB_PORT=5432
   DB_DATABASE=projeto_doar
   DB_USERNAME=sail
   DB_PASSWORD=password

   QUEUE_CONNECTION=database
   BROADCAST_CONNECTION=reverb

   REVERB_APP_ID=local-app-id
   REVERB_APP_KEY=local-app-key
   REVERB_APP_SECRET=local-app-secret
   REVERB_HOST=localhost
   REVERB_PORT=8080
   REVERB_SCHEME=http

   VITE_REVERB_APP_KEY="${REVERB_APP_KEY}"
   VITE_REVERB_HOST="${REVERB_HOST}"
   VITE_REVERB_PORT="${REVERB_PORT}"
   VITE_REVERB_SCHEME="${REVERB_SCHEME}"

   # Optional: API key from https://portaldatransparencia.gov.br/api-de-dados
   # If omitted, external government score gracefully defaults to 0.0
   TRANSPARENCY_TOKEN=
   ```

4. **Start the containers, generate the application key, and migrate + seed the database:**
   ```bash
   ./vendor/bin/sail up -d
   ./vendor/bin/sail artisan key:generate
   ./vendor/bin/sail artisan migrate --seed
   ```
   > Seeding runs `CategorySeeder` (required to populate service categories in the request form) and creates a test user (`test@example.com`).

5. **Install frontend dependencies and start the development servers:**
   ```bash
   ./vendor/bin/sail npm install
   ./vendor/bin/sail npm run dev
   ```

6. **In separate terminals, start the queue worker and Reverb WebSocket server:**
   ```bash
   ./vendor/bin/sail artisan queue:listen --tries=1
   ./vendor/bin/sail artisan reverb:start
   ```

The application will be available at `http://localhost` (and Mailpit at `http://localhost:8025`).

---

### Option B: Local PHP & Node.js Setup (Without Docker)

**Prerequisites:** PHP `>= 8.2`, Composer, Node.js `>= 18`, npm, and PostgreSQL (or SQLite for quick testing).

1. **Install dependencies and bootstrap `.env`:**
   ```bash
   git clone <repository-url> projeto-doar
   cd projeto-doar
   cp .env.example .env
   composer install
   npm install
   php artisan key:generate
   ```

2. **Configure database and Reverb variables in `.env`** (see the `.env` block above; for SQLite, ensure `database/database.sqlite` exists and set `DB_CONNECTION=sqlite`).

3. **Run migrations and seeders:**
   ```bash
   php artisan migrate --seed
   ```

4. **Start the development stack** (HTTP server, queue worker, Pail log tailer, and Vite HMR):
   ```bash
   composer run dev
   ```

5. **Start the WebSocket server in a second terminal** (required for real-time chat):
   ```bash
   php artisan reverb:start
   ```

### Running Tests

```bash
composer test
# or via Sail:
./vendor/bin/sail artisan test
```
