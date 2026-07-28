# Food Delivery Enterprise

This repository contains a multi-app food commerce platform designed to support a modern delivery ecosystem. The project brings together customer-facing, vendor-facing, driver-facing, and admin experiences in one workspace, with a shared backend service powering the experience.

## What this project includes

- Customer app for browsing food, placing orders, managing cart, checkout, and account features
- Vendor app for vendor operations and order management
- Driver app for delivery workflow and status tracking
- Admin app for operational oversight and management tasks
- Shared backend service for APIs, routes, and business logic

## Project structure

- customer-app/ - React Native / Expo customer experience
- vendor-app/ - Expo-based vendor operations app
- driver-app/ - Expo-based delivery operations app
- admin-app/ - Expo-based admin experience
- customer-backend/ - Node.js backend service and API routes
- docs/ - product, deployment, and release documentation

## Tech stack

- React Native with Expo
- React Navigation
- Supabase integration for app configuration and data access
- Node.js backend service
- Shared environment-based configuration for mobile apps and services

## Getting started

### Prerequisites

- Node.js and npm
- Expo CLI
- A mobile emulator/simulator or a physical device for testing

### 1. Install dependencies

For each app you want to run, install its dependencies:

```bash
cd customer-app
npm install
```

```bash
cd vendor-app
npm install
```

```bash
cd driver-app
npm install
```

```bash
cd admin-app
npm install
```

```bash
cd customer-backend
npm install
```

### 2. Start the backend

```bash
cd customer-backend
npm start
```

### 3. Start a mobile app

Example for the customer experience:

```bash
cd customer-app
npx expo start -c
```

You can then run the app in Expo Go or a simulator.

## Environment configuration

The mobile apps and backend rely on environment-based configuration values. Make sure the relevant .env files are present and populated before running the services.

## Project status

This repository is an early-to-mid-stage MVP-style implementation focused on demonstrating a complete multi-app food delivery experience with shared backend logic.

## Notes

This project is intended as a working prototype and learning platform for a broader food delivery enterprise experience. It includes product flow scaffolding, app navigation, and early feature implementations across several app surfaces.
