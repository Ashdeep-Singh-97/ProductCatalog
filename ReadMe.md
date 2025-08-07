Auth Routes (/api/auth)
POST /api/auth/register
Register a new user
Access: Public
POST /api/auth/login
Login and start session
Access: Public
POST /api/auth/logout
Logout the user
Access: Authenticated users
GET /api/auth/verify
Verify current user session
Access: Customer, Admin

Product Routes (/api/products)
GET /
Get all products
Access: Public
GET /:id
Get a specific product by ID
Access: Public
POST /
Create a new product
Access: Admin only
PUT /:id
Update an existing product
Access: Admin only
DELETE /:id
Delete a product
Access: Admin only

Order Routes (/api/orders)
POST /
Create a new order with product list
Access: Customer, Admin
GET /
Get all orders (user's own for customers)
Access: Customer, Admin
GET /:id
Get a specific order by ID
Access: Customer, Admin
PUT /:id/status
Update status of an order (pending/shipped/cancelled)
Access: Admin only
DELETE /:id
Cancel an order (customer cancels own, admin any)
Access: Customer, Admin

installation steps
backend :
cd backend/
npm i

frontend :
cd frontend/
npm i

Then convert .env.sample into .env and fill in required values in both frontend and backend .env
Note :
Origin in backend .env is supposed to be FRONTEND hosted URL (localhost:5173 is using React on localhost)