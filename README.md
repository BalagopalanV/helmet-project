# Helmet Product Inventory Dashboard

A simple single-page inventory management dashboard built for a helmet retail business, allowing operations staff to view, search, filter, add, edit, and delete products.

## Tech Stack

- React 18 + TypeScript
- Vite
- Ant Design (UI components — table, forms, modals, notifications)
- Tailwind CSS (layout and spacing utilities)

## Features

- Product listing in a responsive table with sorting and pagination
- Search by product name or SKU
- Filter by brand and status
- Add / Edit product via modal form with validation:
  - Required field checks
  - SKU minimum length (5 characters)
  - Selling price cannot exceed MRP
  - Stock cannot be negative
- View product details in a read-only modal
- Delete product with confirmation prompt
- Loading indicator while data is being fetched
- Empty state when no products match filters
- Success / error notifications for all actions
- Data persisted in browser `localStorage` (simulating a backend), seeded from `src/data/products.json` on first run

## Project Structure