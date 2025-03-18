# PERN Stack E-commerce Workshop

This repository contains materials for a workshop on the PERN (PostgreSQL, Express, React, Node.js) stack, focusing on building a basic e-commerce application.

## Workshop Structure

The repository is divided into two main parts:

1. **Solution**: A complete working implementation of the e-commerce application
2. **Todo**: A partially implemented version for workshop participants to complete

## Learning Objectives

- Understand and implement RESTful API endpoints using Express.js
- Work with PostgreSQL database using Prisma ORM
- Implement React hooks (useState, useEffect) for managing state and side effects
- Build a simple e-commerce flow with product listing, product details, and cart functionality

## Prerequisites

- Node.js (v14+)
- PostgreSQL database
- Basic knowledge of JavaScript, React, and Express

## Getting Started

### Database Setup

1. Install PostgreSQL if you haven't already
2. Create a database named "ecommerce":
   ```
   createdb ecommerce
   ```
3. Configure the connection in the `.env` file:
   ```
   DATABASE_URL="postgresql://postgres:postgres@localhost:5432/ecommerce?schema=public"
   ```

### Solution Project

To run the complete solution:

1. Start the backend:

   ```
   cd solution/server
   npm install
   npx prisma migrate dev
   npm run db:seed
   npm run dev
   ```

2. Start the frontend:
   ```
   cd solution/client
   npm install
   npm run dev
   ```

### Workshop Tasks

Participants will need to complete the following tasks in the todo project:

#### Backend Tasks (Express + Prisma)

1. Implement GET /api/products endpoint to fetch all products
2. Implement GET /api/products/:id endpoint to fetch a single product
3. Implement POST /api/products endpoint to create a new product
4. Implement PUT /api/products/:id endpoint to update a product
5. Implement DELETE /api/cart/items/:id endpoint to remove an item from the cart

#### Frontend Tasks (React Hooks)

1. Implement useState in the Home component to manage:

   - products array
   - loading state
   - error messages

2. Implement useEffect in the Home component to:

   - Fetch products when the component mounts
   - Update the state accordingly

3. Implement useState in the ProductDetail component to manage:

   - product object
   - quantity state
   - loading state
   - error messages

4. Implement useEffect in the ProductDetail component to:
   - Fetch product details when the component mounts or the ID changes
   - Update the state accordingly

## Running the Workshop Project

1. Start the backend:

   ```
   cd todo/server
   npm install
   npx prisma migrate dev
   npm run db:seed
   npm run dev
   ```

2. Start the frontend:
   ```
   cd todo/client
   npm install
   npm run dev
   ```

## API Reference

The application provides the following API endpoints:

- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get a specific product
- `POST /api/products` - Create a new product
- `PUT /api/products/:id` - Update a product
- `DELETE /api/products/:id` - Delete a product
- `GET /api/cart/:userId` - Get a user's cart
- `POST /api/cart/items` - Add an item to the cart
- `PUT /api/cart/items/:id` - Update cart item quantity
- `DELETE /api/cart/items/:id` - Remove an item from the cart
- `POST /api/orders` - Create a new order
- `GET /api/orders/:userId` - Get a user's orders

## Project Structure

```
├── solution/              # Complete implementation
│   ├── client/            # React frontend
│   │   ├── src/
│   │   │   ├── assets/    # CSS files and assets
│   │   │   ├── components/# React components
│   │   │   ├── context/   # React context (for cart)
│   │   │   ├── pages/     # Page components
│   │   │   └── services/  # API service functions
│   ├── server/            # Express backend
│   │   ├── prisma/        # Prisma schema and migrations
│   │   └── index.js       # Express server
├── todo/                  # Workshop implementation with TODOs
│   ├── client/            # React frontend with hooks to implement
│   └── server/            # Express backend with endpoints to implement
```

## Resources

- [React Hooks Documentation](https://reactjs.org/docs/hooks-intro.html)
- [Express.js Documentation](https://expressjs.com/)
- [Prisma Documentation](https://www.prisma.io/docs/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
