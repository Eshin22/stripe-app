# NexusPrime - Premium Stripe Payment Integration

A modern, high-performance SaaS landing page and payment processing application built with **Next.js 16**, **TypeScript**, and **Stripe**. This project demonstrates a production-ready implementation of Stripe Elements with a secure payment intent workflow.

![Project Status](https://img.shields.io/badge/status-active-success.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

## 🚀 Features

-   **Premium UI/UX**: Fully responsive, dark-mode first design with glassmorphism effects and smooth transitions.
-   **Dynamic Checkout**: Secure payment flow that accepts dynamic pricing and product information via URL parameters.
-   **Stripe Integration**:
    -   Server-side Payment Intent creation.
    -   Client-side Stripe Elements (Payment Element) for secure card handling.
    -   Handling of payment states (processing, success, error).
-   **Multi-Page Layout**:
    -   **Home**: Landing page with Hero, Features, and Pricing tease.
    -   **Products**: 3-tier pricing grid (Starter, Pro, Enterprise).
    -   **About**: Company information and stats.
    -   **Contact**: Functional contact form UI.
    -   **Success**: Post-payment confirmation page.
-   **Type Safety**: Built entirely with TypeScript for robust code quality.

## 🛠️ Tech Stack

-   **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
-   **Language**: [TypeScript](https://www.typescriptlang.org/)
-   **Styling**: Custom CSS (CSS Modules/Global Styles) with CSS Variables.
-   **Payments**: [Stripe](https://stripe.com/)
-   **Deployment**: Vercel (Recommended)

## ⚙️ Prerequisites

Before you begin, ensure you have the following:

-   **Node.js**: v18.17.0 or higher.
-   **Stripe Account**: A Stripe account to get your API keys.

## 📦 Installation

1.  **Clone the repository**:
    ```bash
    git clone <repository-url>
    cd stripe-app
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

## 🔑 Configuration

1.  Create a `.env.local` file in the root directory:
    ```bash
    cp .env.local.example .env.local
    ```

2.  Add your Stripe API keys to `.env.local`:
    ```env
    # Stripe Secret Key (from Dashboard -> Developers -> API Keys)
    STRIPE_SECRET_KEY=sk_test_...

    # Stripe Publishable Key
    NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
    ```

    > **Note**: Ensure you are using **Test Mode** keys for development.

## 🏃‍♂️ Running Locally

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📂 Project Structure

```bash
sample-app/
├── src/
│   ├── app/
│   │   ├── api/                # API Routes
│   │   │   └── create-payment-intent/
│   │   ├── checkout/           # Dynamic Checkout Page
│   │   ├── products/           # Product Selection Page
│   │   ├── success/            # Payment Success Page
│   │   ├── about/              # About Page
│   │   ├── contact/            # Contact Page
│   │   ├── layout.tsx          # Root Layout (Navbar/Footer)
│   │   └── page.tsx            # Home Page
│   ├── components/
│   │   ├── CheckoutForm.tsx    # Stripe Payment Element Component
│   │   ├── Navbar.tsx          # Global Navigation
│   │   └── Footer.tsx          # Global Footer
│   └── lib/                    # Utilities
├── public/                     # Static assets
└── ...config files
```

## 💳 Testing Payments

You can use Stripe's test cards to simulate transactions:

| Card Number | Date | CVC | Zip |
| :--- | :--- | :--- | :--- |
| `4242 4242 4242 4242` | Any Future Date | Any 3 Digits | Any |

## 🛡️ Security

-   **Server-Side Intents**: Payment amounts are validated and intents are created on the server, never on the client.
-   **Environment Variables**: Sensitive keys are stored in `.env.local` and never committed to version control.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
