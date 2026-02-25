# SaaS ERP/Accounting Application - Indian Businesses

## Feature: View As Customer/Vendor (Super Admin)

This feature allows a Super Admin to view the portal exactly as a specific customer or vendor would.

### Implementation Details

#### 1. Authentication Middleware
- Updated `requireRole` in `server/src/middleware/auth.ts` to allow `super_admin` access to routes restricted to `customer` or `vendor` roles.

#### 2. Backend API Support
- Modified portal API endpoints in `server/routes.ts` (e.g., `/api/vendor/purchase-orders`, `/api/vendor/bills`, etc.) to check for a `vendorId` or `customerId` query parameter when the user is a `super_admin`.
- If the parameter is present, the API returns data for that specific entity instead of the logged-in user's entity.
- Updated action routes (Accept, Reject, Confirm, Dispute) to support `super_admin` overrides while maintaining security checks.

#### 3. Frontend Portal Integration
- Updated portal pages to detect if the user is a `super_admin` and if a specific customer/vendor is selected in the global store.
- Appended `?customerId=X` or `?vendorId=X` to API calls when viewing as another entity.
- Added `selectedCustomerId`/`selectedVendorId` to `useEffect` dependency arrays to ensure data refreshes immediately when the selection changes in the header dropdowns.

### Pages Updated
- **Customer Portal**: Quotes, Invoices, Receipts, Payment History, Dashboard, Profile.
- **Vendor Portal**: Purchase Orders, Bills, Items, Receipts, Payment History, Dashboard, Profile.

### Security
- Selection of "View As" is restricted to users with the `super_admin` role.
- All portal API calls still require valid authentication tokens.
- Cross-entity data access is strictly controlled by the backend role-based logic.
