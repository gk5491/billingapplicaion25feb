# SaaS ERP/Accounting Application for Indian Businesses

## Project Overview
This is a comprehensive SaaS ERP and accounting application tailored for the Indian market, built with React, TypeScript, Express, and PostgreSQL (Drizzle ORM).

## Key Features
- **Super Admin "View As" Feature**: Super Admins can select a specific Customer or Vendor to filter all application data (Invoices, Sales Orders, etc.) as if they were that user.
- **Invoices & Sales Orders**: Full management of sales documents with Indian tax compliance (GST).
- **Customer/Vendor Management**: Detailed profiles and transaction history.
- **Role-Based Access Control**: Support for Super Admin, Admin, Customer, and Vendor roles.

## Tech Stack
- **Frontend**: React, Vite, Tailwind CSS, Shadcn UI, TanStack Query, Wouter (routing).
- **Backend**: Express.js.
- **Database**: PostgreSQL with Drizzle ORM.
- **State Management**: Zustand (Auth Store).

## Implementation Details: "View As" Filtering
Filtering is implemented primarily on the frontend in the `filteredX` logic of various pages:
- `client/src/store/authStore.ts`: Stores `selectedCustomerId` and `selectedVendorId`.
- `client/src/pages/invoices.tsx`: Filters invoices by `selectedCustomerId`.
- `client/src/pages/sales-orders.tsx`: Filters sales orders by `selectedCustomerId`.
- `client/src/pages/customers.tsx`: Filters customer list to show only the selected customer.
- `client/src/pages/vendors.tsx`: Filters vendor list to show only the selected vendor.
- `client/src/pages/customer-invoices.tsx` & `customer-sales-orders.tsx`: Filters data for the customer portal view when accessed by Super Admin.
