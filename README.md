# TruEstate Retail Sales Management System

## Overview
A comprehensive retail sales management system with search, filtering, sorting, and pagination capabilities. The system processes sales data with advanced filtering options and provides a really intuitive user interface for managing retail transactions.

## Tech Stack
- Frontend: React.js with Vite
- Backend: Node.js with Express
- Database: JSON file (for simplicity)
- UI Framework: Tailwind CSS
- State Management: React Hooks

## Search Implementation Summary
Full-text search across customer name and phone number with case-insensitive matching. Search works independently and in combination with filters and sorting.

## Filter Implementation Summary
Multi-select filtering for customer region, gender, age range, product category, tags, payment method, and date range. Filters maintain state and work in combination with other features.

## Sorting Implementation Summary
Sorting by date (newest first), quantity, and customer name (A-Z) with preservation of active search and filter states.

## Pagination Implementation Summary
10 items per page with next/previous navigation that retains all active search, filter, and sort states.

## Setup Instructions
1. Clone the repository
2. Install dependencies for both frontend and backend:
   - `cd frontend && npm install`
   - `cd ../backend && npm install`
3. Start the backend: `cd backend && npm start`
4. Start the frontend: `cd frontend && npm run dev`
5. Access the application at `http://localhost:5173`
