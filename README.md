🍱 VaProN – Smart Mess Subscription Platform

VaProN is a subscription-based food management web app designed to simplify daily mess operations for customers, mess partners, delivery staff, and admins.
This project is built as a working prototype for hackathons, focusing on UX, business logic, and scalability, without relying on a real backend.

🚀 Problem Statement

Students and working professionals struggle with inconsistent mess services.

Mess owners lack centralized order visibility.

No clear tracking of meals, subscriptions, or revenue.

Existing platforms focus on on-demand food, not subscription meals.

💡 Solution

MessMate introduces a subscription-first model where:

Users buy monthly plans (₹2200 / ₹2500 / ₹3000 or half-meal plans).

Meals are completely free within plan limits.

Extra items (egg/chicken) are allowed only if the plan supports it.

No food prices are shown to customers (subscription-only experience).

🧩 App Flow (On App Open)

Four main entry points:

Customer

Mess Partner

Delivery Partner

Admin Portal

👤 Customer Module

Authentication (Prototype-only, no backend)

Monthly subscription selection:

1 Meal per Day (Lunch / Dinner)

Full Day (Lunch + Dinner)

Time-restricted ordering:

Lunch order before 11:30 AM

Dinner order before 6:00 PM

Menu shows food options only (no prices)

Special meals handled via plan limits

Features:

⭐ Last meal rating & review

🚴 “See when your tiffin is reaching” (mock live chat)

Predefined delivery chat responses for demo

🏪 Mess Partner Module

Prototype login with Mess Name & ID

Features:

Upload today’s menu (Lunch / Dinner)

View monthly order summary

See total meals ordered today

Messes available in prototype:

Annapurna Mess

Leaf Mess

Prince Mess

🚚 Delivery Partner Module

Prototype login (Delivery ID based)

Dashboard shows:

Customer list & ordered meals

New message indicators (red dot)

Predefined chat replies

Delivery partners in prototype:

Shivam Shrivastava

Sourabh Sahu

Rahul Dew

🛠️ Admin Portal

Secure prototype login

Features:

Total customers overview

Registered mess list

Meal-wise cost calculation per mess

Monthly profit & revenue analysis

Complete account & transaction history

Manage mess & delivery partners

💰 Business Logic (Prototype)

Customers pay only subscription amount

Meal cost is hidden from customers

Admin calculates:

Meals per mess

Cost per meal

Total payout per mess

Monthly profit

🎨 UI & UX

High-impact, modern UI

Rich animations and transitions

Mobile-first design

Judge-friendly demo experience

Clean separation of:

Business logic

Operations

User experience

🧪 Tech Stack
Frontend

React

Tailwind CSS

Framer Motion

Chart.js / Recharts

Backend (Prototype)

No real backend

localStorage used as mock database

Backend (Future Scope)

Node.js

Express.js

MongoDB

Firebase Authentication / JWT

🔐 Authentication (Prototype)

No real authentication

Predefined users can log in

New users see simulated signup success

All data is temporary and demo-only

📦 Project Purpose

Hackathon prototype

UX & system design showcase

Business + tech combined solution

Easily extendable to a real production app

🌱 Future Enhancements

Real-time backend integration

Payment gateway

Vendor-defined meal limits

Real delivery tracking

Push notifications

Mobile app (React Native / Flutter)

🏁 Conclusion

MessMate is not just a food app —
it’s a subscription ecosystem connecting customers, mess owners, delivery staff, and admins in one seamless platform.
