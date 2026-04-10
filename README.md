# DeepClean — At-home cleaning services platform

A complete booking platform with customer, partner, and admin flows. Built across 9 phases from the project spec.

## Tech stack

- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT, MVC architecture
- **Frontend:** Next.js 14 (App Router), Tailwind CSS, Zustand, Axios

## Project structure

```
deepcleanweb/
├── backend/
│   ├── src/
│   │   ├── app.js              # Express entry
│   │   ├── config/db.js        # Mongo connection
│   │   ├── controllers/        # Route handlers
│   │   ├── middleware/         # auth, errorHandler
│   │   ├── models/             # User, Otp, Hub, Service, Partner, Booking, Notification
│   │   ├── routes/             # auth, services, booking, partner, admin, payment, notifications
│   │   ├── services/           # assignment, payment, notification
│   │   └── utils/seed.js       # Seed script
│   ├── .env.example
│   └── package.json
│
└── frontend/
    ├── app/                    # Next.js App Router pages
    │   ├── layout.js
    │   ├── page.js             # Home + location detection
    │   ├── login/              # OTP login
    │   ├── services/           # Service list + detail
    │   ├── booking/            # Slot → Address → Checkout
    │   ├── bookings/           # My bookings + live tracking
    │   ├── partner/            # Partner dashboard + register
    │   └── admin/              # Admin dashboard, hubs, partners, bookings
    ├── components/Header.js
    ├── services/api.js         # Axios instance
    ├── store/                  # Zustand stores (auth, booking, location)
    ├── tailwind.config.js
    └── package.json
```

## Getting started

### Prerequisites
- Node.js 18+
- MongoDB running locally (or a hosted URI)

### 1. Backend

```bash
cd backend
cp .env.example .env            # then edit as needed
npm install
npm run seed                    # creates sample hubs, services, admin, partner, user
npm run dev                     # http://localhost:5000
```

Health check: `GET http://localhost:5000/health`

**Seed creates:**
- Admin mobile: `9999999999`
- Partner mobile: `8888888888`
- User mobile: `7777777777`
- Test pincodes: `400001`, `110001`, `560001`

### 2. Frontend

```bash
cd frontend
cp .env.local.example .env.local
npm install
npm run dev                     # http://localhost:3000
```

## API reference (summary)

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/health` | — | Health check |
| POST | `/auth/send-otp` | — | Request OTP (dev mode returns code) |
| POST | `/auth/verify-otp` | — | Verify OTP → JWT |
| GET | `/auth/me` | user | Current user |
| GET | `/services?pincode=xxxxx` | — | List services / check serviceability |
| GET | `/services/:id` | — | Service detail |
| GET | `/booking/slots?date=…&pincode=…` | — | Available slots |
| POST | `/booking` | user | Create a booking |
| GET | `/booking` | user | My bookings |
| GET | `/booking/:id` | user/partner/admin | Booking detail |
| PATCH | `/booking/:id/status` | user/partner/admin | Update status |
| POST | `/booking/:id/accept` | partner | Atomically accept a booking |
| POST | `/partner/register` | user | Register as partner |
| GET | `/partner/me` | partner | Partner profile |
| PATCH | `/partner/availability` | partner | Toggle availability |
| GET | `/partner/jobs` | partner | Notified & accepted jobs |
| POST | `/admin/hub` | admin | Create hub |
| GET | `/admin/hubs` | admin | List hubs |
| PATCH | `/admin/verify-partner/:id` | admin | Verify partner |
| GET | `/admin/bookings` | admin | List all bookings |
| GET | `/admin/stats` | admin | Dashboard stats |
| GET | `/payment/quote?amount=1000` | — | Fee breakdown |
| POST | `/payment/pay` | user | Mock pay a booking |
| GET | `/notifications` | auth | List in-app notifications |

## Booking status flow

```
CREATED → ASSIGNED → ACCEPTED → ON_THE_WAY → STARTED → COMPLETED
                                                         ↘ CANCELLED
```

## Assignment & race-condition handling (Phase 6)

The critical path is in `backend/src/services/assignment.service.js`:

- `getAvailableSlots` — scans verified+available partners for the hub, subtracts per-partner slot conflicts, and returns slots with spare capacity.
- `assignBooking` — selects up to 5 matching partners, notifies them, and marks the booking `ASSIGNED`.
- `acceptBooking` — uses **`findOneAndUpdate` with `{ status: 'ASSIGNED', partnerId: null }`** as the filter. MongoDB guarantees atomicity on a single document, so if two partners hit Accept concurrently, exactly one wins and the other receives a 409.

## Payment (Phase 7)

`backend/src/services/payment.service.js` calculates:

```
platformFee   = total × 0.20
partnerPayout = total − platformFee
```

Commission rate is configurable via `PLATFORM_COMMISSION` in `.env`.

## Notifications (Phase 9)

Notifications are persisted to Mongo and logged to console (mocking SMS/WhatsApp). Bookings poll every 5 seconds on the detail page to give the user live status tracking. The assignment service sends events on:
- `BOOKING_CREATED` → user
- `BOOKING_ASSIGNED` → notified partners
- `BOOKING_ACCEPTED` → user
- `BOOKING_<STATUS>` → user on every status transition

## Next steps (future work)

> "Refactor this into scalable architecture with Redis + WebSockets"

To run this as a real-time service at scale:
- Replace polling with **WebSockets / Socket.IO** rooms per booking.
- Use **Redis pub/sub** to fan out status events across horizontally-scaled workers.
- Move OTPs to Redis with native TTL instead of the Mongo TTL index.
- Add a distributed lock (Redis `SET NX`) in addition to the atomic Mongo claim for belt-and-braces race protection.
- Offload partner notification fan-out to a BullMQ queue.
