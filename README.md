# 👔 Designzy Backend

A smart clothing customization and tailoring platform backend built with Node.js and Express.

## 🚀 Overview

Designzy enables customers to:

* Design custom clothing online
* Select fabrics, colors, embroidery, and patterns
* Get AI-assisted design recommendations
* Connect directly with professional tailors
* Place and track customized clothing orders

The platform bridges the gap between customers, fabric wholesalers, printers, and tailors.

---

## ✨ Features

### 👕 Custom Outfit Design

* Body measurements input
* Fabric selection
* Color customization
* Embroidery options
* Pattern selection
* AI-assisted design generation

### 🧵 Tailor Management

* Browse available tailors
* View ratings and reviews
* Check tailoring services
* Assign orders to tailors

### 🏭 Fabric Supplier Management

* Fabric inventory
* Pricing information
* Multiple fabric categories
* Color availability tracking

### 📦 Order Management

* Place custom orders
* Track order status
* Delivery options
* Payment options

---

## 🛠 Tech Stack

* Node.js
* Express.js
* REST API
* JSON File Storage
* CORS
* Body Parser

---

## 📂 Project Structure

```bash
project/
│
├── businesses.json      # Tailors, wholesalers, printers
├── designs.json         # Customer designs
├── orders.json          # Order records
├── users.json           # User authentication
│
├── routes/
├── controllers/
├── middleware/
│
├── server.js
└── package.json
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/designzy-backend.git
cd designzy-backend
```

### Install Dependencies

```bash
npm install
```

### Start Server

```bash
npm start
```

For development:

```bash
npm run dev
```

---

## 🔌 API Modules

### User APIs

* Login
* Authentication
* Role Management

### Design APIs

* Create Design
* View Designs
* Update Design
* Delete Design

### Business APIs

* Tailor Listing
* Fabric Wholesalers
* Printing Services

### Order APIs

* Create Order
* Order Tracking
* Status Updates

---

## 📊 Workflow

```text
Customer
   ↓
Create Design
   ↓
Select Fabric
   ↓
Choose Tailor
   ↓
Place Order
   ↓
Production
   ↓
Delivery
```

---

## 🎯 Future Enhancements

* MongoDB Integration
* JWT Authentication
* Razorpay Payment Gateway
* AI Design Recommendations
* Tailor Dashboard
* Admin Dashboard
* Real-Time Order Tracking
* Cloud Storage Integration

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome.

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push your branch
5. Create a Pull Request

---

## 📜 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Dushyant Sharnagat**

Data Science Engineering Student | Web Developer | Community Builder

LinkedIn: https://linkedin.com/in/dushyant-sharnagat
GitHub: https://github.com/yourusername
