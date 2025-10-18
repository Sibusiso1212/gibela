# GibElA Backend Services Outline

This document outlines the proposed backend services for the GibElA e-hailing application. The backend will be responsible for managing user and driver data, handling trip requests, processing payments, and sending notifications.

## Technology Stack (Proposed)
*   **Language:** Node.js (with TypeScript)
*   **Framework:** Express.js
*   **Database:** PostgreSQL (or MySQL, based on the SQL schema provided)
*   **Real-time Communication:** Socket.IO (for driver notifications and live location updates)
*   **Authentication:** JWT (JSON Web Tokens)
*   **Cloud Platform:** AWS (EC2, RDS, S3, SNS/SQS for notifications) or similar

## Core Services and API Endpoints

### 1. Authentication Service
*   **`/api/auth/register/user` (POST)**: Register a new user.
    *   Input: `username`, `password`, `email`, `phone_number`, `first_name`, `last_name`
    *   Output: `user_id`, `token`
*   **`/api/auth/register/driver` (POST)**: Register a new driver.
    *   Input: `username`, `password`, `email`, `phone_number`, `first_name`, `last_name`, `vehicle_make`, `vehicle_model`, `license_plate`
    *   Output: `driver_id`, `token`
*   **`/api/auth/login` (POST)**: Authenticate user or driver.
    *   Input: `username`, `password`, `role` (user/driver)
    *   Output: `user_id`/`driver_id`, `token`
*   **`/api/auth/me` (GET)**: Get current authenticated user/driver details.
    *   Output: User/Driver object

### 2. User Service
*   **`/api/users/:id` (GET)**: Get user profile.
*   **`/api/users/:id` (PUT)**: Update user profile.
*   **`/api/users/:id/rating` (PUT)**: Update user rating (e.g., by driver).

### 3. Driver Service
*   **`/api/drivers/:id` (GET)**: Get driver profile.
*   **`/api/drivers/:id` (PUT)**: Update driver profile.
*   **`/api/drivers/:id/availability` (PUT)**: Update driver availability status.
*   **`/api/drivers/:id/location` (PUT)**: Update driver's current location (real-time via Socket.IO).
*   **`/api/drivers/:id/rating` (PUT)**: Update driver rating (e.g., by user).
*   **`/api/drivers/nearby` (GET)**: Find nearby available drivers.
    *   Input: `latitude`, `longitude`, `radius`
    *   Output: List of `driver_id`, `latitude`, `longitude`, `rating`

### 4. Trip Service
*   **`/api/trips/request` (POST)**: User requests a new trip.
    *   Input: `user_id`, `pickup_latitude`, `pickup_longitude`, `destination_latitude`, `destination_longitude`, `pickup_address`, `destination_address`, `payment_method`
    *   Output: `trip_id`, `status`
    *   Action: Notifies closest available drivers.
*   **`/api/trips/:id/accept` (PUT)**: Driver accepts a trip.
    *   Input: `driver_id`
    *   Output: `trip_id`, `status`
*   **`/api/trips/:id/start` (PUT)**: Driver starts a trip.
    *   Output: `trip_id`, `status`
*   **`/api/trips/:id/complete` (PUT)**: Driver completes a trip.
    *   Output: `trip_id`, `status`, `fare`
*   **`/api/trips/:id/cancel` (PUT)**: User or driver cancels a trip.
    *   Output: `trip_id`, `status`
*   **`/api/trips/user/:user_id` (GET)**: Get all trips for a specific user.
*   **`/api/trips/driver/:driver_id` (GET)**: Get all trips for a specific driver.
*   **`/api/trips/:id` (GET)**: Get details for a specific trip.

### 5. Payment Service
*   **`/api/payments/process` (POST)**: Process a payment for a completed trip.
    *   Input: `trip_id`, `user_id`, `amount`, `payment_method` (for card payments, integrate with a payment gateway like Stripe/Paystack)
    *   Output: `payment_id`, `transaction_status`
*   **`/api/payments/history/user/:user_id` (GET)**: Get payment history for a user.

### 6. Notification Service (Real-time via Socket.IO / WebSockets)
*   **Driver Trip Request Notification:** When a user requests a trip, the closest drivers receive a real-time notification with trip details.
*   **Trip Status Updates:** Users and drivers receive updates on trip status (accepted, started, completed, cancelled).
*   **Driver Location Updates:** Real-time updates of driver location to the user during a trip.

## Key Considerations
*   **Security:** Implement robust authentication (JWT), authorization, and data encryption.
*   **Scalability:** Design services to be stateless and horizontally scalable.
*   **Real-time:** Use WebSockets (Socket.IO) for critical real-time features like location tracking and trip notifications.
*   **Error Handling:** Implement comprehensive error handling and logging.
*   **Geospatial Queries:** Efficiently query for nearby drivers using database geospatial extensions (e.g., PostGIS for PostgreSQL).
