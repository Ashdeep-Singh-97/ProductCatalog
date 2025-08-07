# Project README

Welcome to the project! This document provides an overview of the API routes and installation instructions for the backend and frontend components.

## Table of Contents

* [API Routes](#api-routes)
  * [Authentication Routes](#authentication-routes)
  * [Product Routes](#product-routes)
  * [Order Routes](#order-routes)
* [Installation](#installation)
  * [Backend Setup](#backend-setup)
  * [Frontend Setup](#frontend-setup)
  * [Environment Configuration](#environment-configuration)
  * [Docker Support](#docker-support)

## API Routes

### Authentication Routes

These routes manage user authentication under `/api/auth`.

| Method | Endpoint            | Description                     | Access             |
|--------|---------------------|---------------------------------|--------------------|
| `POST` | `/register`         | Register a new user             | Public             |
| `POST` | `/login`            | Log in and start a session      | Public             |
| `POST` | `/logout`           | Log out the user                | Authenticated users |
| `GET`  | `/verify`           | Verify current user session     | Customer, Admin    |

### Product Routes

These routes handle product operations under `/api/products`.

| Method | Endpoint           | Description                     | Access             |
|--------|--------------------|---------------------------------|--------------------|
| `GET`  | `/`                | Retrieve all products           | Public             |
| `GET`  | `/:id`             | Get a specific product by ID    | Public             |
| `POST` | `/`                | Create a new product            | Admin only         |
| `PUT`  | `/:id`             | Update an existing product      | Admin only         |
| `DELETE` | `/:id`           | Delete a product                | Admin only         |

### Order Routes

These routes manage order operations under `/api/orders`.

| Method | Endpoint               | Description                                | Access             |
|--------|------------------------|--------------------------------------------|--------------------|
| `POST` | `/`                    | Create a new order with product list       | Customer, Admin    |
| `GET`  | `/`                    | Get all orders (user's own for customers)  | Customer, Admin    |
| `GET`  | `/:id`                 | Get a specific order by ID                 | Customer, Admin    |
| `PUT`  | `/:id/status`          | Update order status (pending/shipped/cancelled) | Admin only         |
| `DELETE` | `/:id`               | Cancel an order (customer cancels own, admin any) | Customer, Admin |

## Installation

Follow these steps to set up the project locally.

### Backend Setup

1. Navigate to the backend directory:

cd backend/

npm install


### Frontend Setup

1. Navigate to the frontend directory:

cd frontend/

npm install


### Environment Configuration

1. Copy the `.env.sample` file to `.env` in both frontend and backend directories.
2. Update the `.env` files with the required values.

> **Note**: In the backend `.env`, set the `Origin` to the frontend's hosted URL, e.g., `http://localhost:5173` for React running locally.

### Docker Support

* A `Dockerfile` is provided for the backend only, enabling containerized deployment.