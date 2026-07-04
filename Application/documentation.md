# Alxocart Ecosystem Documentation

Welcome to the comprehensive documentation for the **Alxocart Ecosystem**. Alxocart is a premium e-commerce platform specifically tailored for Alexandria, Egypt. 

The project is structured into three main applications under the `Application/` directory:
1. **Backend**: Fastify + Node.js + TypeORM
2. **Web Frontend**: Next.js + Tailwind CSS + Next-Intl
3. **Mobile App**: Flutter + Clean Architecture + BLoC

---

## 1. Backend E-commerce
**Path:** `Application/Backend_E-commerce/`

The backend serves as the core API, managing authentication, products, and order flow. It is built for extreme speed and scalability.

### Tech Stack
- **Framework:** [Fastify](https://www.fastify.io/)
- **Language:** TypeScript
- **Database ORM:** [TypeORM](https://typeorm.io/)
- **Database:** PostgreSQL
- **Auth:** JWT (JSON Web Tokens), `bcrypt` for hashing.

### Database Entities
The schema is defined in `src/entity/`:
- **User:** Manages customer and admin accounts (id, email, password, role).
- **Product:** Manages inventory (id, name, description, price, stock, imageUrl).
- **DeliveryZone:** Stores Alexandria-specific neighborhoods and their delivery fees (e.g., Smouha, Miami, Agami).
- **Order:** Tracks the overarching transaction, calculating subtotal + delivery fee = total. Tracks payment gateways.
- **OrderItem:** Normalizes the cart by storing individual product references, quantities, and locked-in prices at the time of purchase.

### API Routes
The API is registered in `src/index.ts` with prefixes:
- **`POST /api/auth/register`**: Registers a new user.
- **`POST /api/auth/login`**: Authenticates and returns a JWT.
- **`GET /api/products`**: Retrieves the product catalog.
- **`POST /api/products`**: Creates a new product (Admin).
- **`POST /api/checkout`**: Receives an array of cart items and a `zoneId`, calculates the final total, verifies stock, updates the database, and stubs the payment flow to **Paymob** or **Stripe**.
- **`GET /api/checkout/zones`**: Fetches all available Alexandria delivery zones and their respective fees.

---

## 2. Web Frontend E-commerce
**Path:** `Application/Frontend_E-commerce/`

The web application provides a stunning, high-performance storefront for customers.

### Tech Stack
- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS + Vanilla CSS (`globals.css`)
- **Animation:** Framer Motion
- **Icons:** Lucide React
- **Internationalization:** `next-intl`

### Design System: Dark Glassmorphism
The platform bypasses generic themes to implement a deeply curated **Dark Glassmorphism** aesthetic. 
- Deep background colors (`#0F172A`).
- Translucent "glass" panels (`bg-white/5` with `backdrop-blur`).
- Electric Indigo/Primary gradients.

### Core Features
- **Localization (i18n):** Full support for English (`/en`) and Arabic (`/ar`). The UI seamlessly flips direction (LTR to RTL) based on the locale, ensuring a native experience for Egyptian users.
- **Cart Drawer:** Built using `framer-motion`, this slide-out drawer (`src/components/CartDrawer.tsx`) lets users view their cart without navigating away from the shop. It adapts its slide direction based on the current RTL/LTR state.
- **Alexandria Checkout Flow:** A localized, multi-step checkout (`src/app/[locale]/checkout/page.tsx`) that:
  - Lets users pick their specific Alexandria Delivery Zone.
  - Re-calculates totals instantly.
  - Provides a choice between local payment gateways (Paymob/Fawry) and International (Stripe).
- **Responsive Layout:** The `Header` handles navigation and state locally, automatically morphing for mobile displays while maintaining a premium glass effect.

---

## 3. Flutter Mobile Application
**Path:** `Application/Flutter_E-commerce/`

The mobile app delivers the Alxocart experience to iOS and Android, mirroring the web's aesthetic with native performance.

### Tech Stack
- **Framework:** Flutter (Dart)
- **Architecture:** Clean Architecture
- **State Management:** `flutter_bloc` + `equatable`
- **Dependency Injection:** `get_it` + `injectable`
- **Navigation:** `go_router`
- **Networking:** `dio`
- **Theming:** `flex_color_scheme`

### Clean Architecture Structure
The project rigorously follows Clean Architecture in `lib/`:
- **`core/`**: Contains app-wide services:
  - `routing/app_router.dart`: Manages the GoRouter configuration.
  - `theme/app_theme.dart`: Generates the deeply integrated dark indigo theme.
  - `di/`: Dependency injection setup (prepared for implementation).
- **`features/`**: Divided by specific domains (e.g., `home`, `splash`):
  - **domain:** Business logic, Entities, and UseCases.
  - **data:** Network calls (Dio), DTOs, and Repositories.
  - **presentation:** UI Widgets, Pages, and BLoC components.

### UI Implementation
- **FlexColorScheme:** Configured to exactly match the Web's Dark Glassmorphism. It automatically colors the `AppBar`, `Scaffold`, and inputs to a high-contrast indigo profile with heavy border radiuses.
- **Splash Screen (`splash_page.dart`):** Features explicit animation controllers to beautifully scale and fade the logo before redirecting to the Home page.
- **Home Screen (`home_page.dart`):** Utilizes dynamic grid views and a custom "Summer Collection" hero banner to highlight premium items.

---

## Getting Started

### To run the Backend:
```bash
cd Application/Backend_E-commerce
npm install
npm run dev
```

### To run the Web Frontend:
```bash
cd Application/Frontend_E-commerce
npm install
npm run dev
# App will run on http://localhost:3000
```

### To run the Mobile App:
```bash
cd Application/Flutter_E-commerce
flutter pub get
flutter run
```
