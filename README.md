# 💎 Aashapura Jewellers — AI-Powered Gold Jewellery E-Commerce Platform

A real-world, full-stack, enterprise-grade **Gold & Diamond Jewellery E-Commerce Web Application** built for **Aashapura Jewellers** (Est. 1988, Zaveri Bazaar, Mumbai).

Combines luxury craftsmanship, real-time gold rates, dynamic price calculations, multi-currency conversion, an AI shopping concierge, natural language budget discovery, image-based jewellery visual search, 3D custom jewellery builder, online checkout with payment verification, order tracking, downloadable digital GST PDF invoices, and a comprehensive store administration dashboard.

---

## 🌟 Key Features

### 1. 💰 Live Gold Rates & Dynamic Price Engine
- **Live Bullion Feed**: Tracks real-time rates for **24K Fine Gold (99.9%)**, **22K Hallmark Gold (91.6%)**, and **18K Diamond Gold (75.0%)**.
- **Transparent Mathematical Pricing Formula**:
  $$\text{Final Price} = (\text{Gold Weight} \times \text{Live Purity Rate}) + \text{Wastage Charges} + \text{Artisan Making Charges} + \text{Diamond Value} + \text{3\% GST}$$
- **Interactive Price Breakdown**: Customers can view an itemized breakdown of every gram, charge, and tax on every product card and detail page.
- **Price Snapshot Protection**: Freezes the exact gold rate and calculation breakdown into the order record upon purchase, protecting confirmed orders from subsequent market swings.
- **Interactive 7-Day Bullion Trend Chart**: Live trend visualizer on the homepage.

### 2. 🤖 AI-Powered Shopping Suite
- **Natural Language Budget Finder**: Understands conversational requests such as *"Show me 22K earrings under ₹50,000"* or *"I have ₹75,000 for sister's wedding"*, extracting budgets, purities, and occasions with relevancy scoring.
- **AI Shopping Assistant Chatbot**: Floating 24/7 concierge answering questions on 22K vs 24K purity, BIS Hallmarking with 6-digit laser HUID codes, price formulas, and recommending matching pieces.
- **Visual Image-Based Jewellery Search**: Customers can upload a photo from their device or select visual design presets to search the Aashapura Vault using visual contour and similarity matching.
- **AI Gift Advisor**: Matches Occasion (Wedding, Anniversary, Birthday, Diwali) + Recipient (Wife, Mother, Sister, Daughter) + Budget, and generates a personalized handwritten gift note.
- **Build Your Jewellery (Customizer)**: Interactive step-by-step studio where customers customize jewellery type, craft style, gold purity, net weight (3g–50g), and diamonds, watching the dynamic quotation update in real time.

### 3. 🌐 Global Currency Converter
- Live dynamic conversion across 8 world currencies:
  - **INR (₹)** — Indian Rupee (Base)
  - **USD ($)** — US Dollar
  - **EUR (€)** — Euro
  - **GBP (£)** — British Pound
  - **AED (د.إ)** — UAE Dirham
  - **AUD (A$)** — Australian Dollar
  - **CAD (C$)** — Canadian Dollar
  - **JPY (¥)** — Japanese Yen

### 4. 🛒 Full E-Commerce & Checkout Workflow
- **Wishlist & Bag**: Persistent shopping bag, quantity controls, and custom laser engraving requests.
- **Festive Coupons**: Interactive discount engine supporting percentage and flat discounts (`DIWALI10`, `WELCOME500`, `AKSHAY15`, `GOLD2026`).
- **Encrypted Checkout**: Shipping address management and simulated payment gateway (UPI with Google Pay/PhonePe, Credit/Debit Cards, Net Banking, EMI).
- **Celebratory Confirmation**: Festive confetti animation upon payment verification.

### 5. 📄 Downloadable Digital GST PDF Invoices
- Generated dynamically by the backend using `reportlab`:
  - Official Aashapura Jewellers header & Zaveri Bazaar boutique address
  - GSTIN (`27AAACA1234F1Z5`) and BIS Hallmark License (`HM/916/GOLD/2026`)
  - Complete customer billing & shipping addresses
  - Itemized table with Gold Purity, Weight (g), Gold Rate/g snapshot, Making, Wastage, Diamond charges, GST (3%), and Final Amount
  - Authorized signatory and hallmark declaration
  - Direct download from Customer Account and Order Confirmation pages

### 6. 🚚 Real-Time Order Tracking
- Visual 7-step tracking pipeline:
  $$\text{Order Placed} \to \text{Payment Confirmed} \to \text{Processing \& Crafting} \to \text{Packed} \to \text{Dispatched} \to \text{Out for Delivery} \to \text{Delivered}$$
- Armoured BlueDart logistics details with tracking numbers and location milestone logs.

### 7. 👑 Royal Admin Management Dashboard
- Accessible at `/admin`:
  - **Overview**: Real-time sales metrics, order volumes, live rates, low-stock warnings (≤ 3 pieces).
  - **Live Gold Rate Manager**: Update 24K, 22K, 18K rates per gram; updates all catalog prices across the entire website instantly.
  - **Product & Stock Manager**: Add new mastercraft jewellery pieces with custom weights, making charges, diamond specs, and images.
  - **Order Pipeline & Dispatch**: Advance customer orders through crafting and transit milestones, assign tracking numbers, and download official PDF tax invoices.
  - **Promotional Coupons**: Create and monitor promo codes for festivals and weddings.

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: React 19 + Vite 8
- **Styling**: Tailwind CSS + Custom Royal Gold aesthetic (`#D4AF37`, deep navy `#0B1120`, champagne accents)
- **Icons**: Lucide React
- **Routing**: React Router DOM 7
- **HTTP Client**: Axios with JWT Bearer interceptor
- **Effects**: Canvas Confetti

### Backend
- **Framework**: Python 3.14 + Django 5.2
- **API**: Django REST Framework (DRF)
- **Authentication**: SimpleJWT (JSON Web Tokens)
- **PDF Generation**: ReportLab
- **Database**: SQLite default (switchable to MySQL with `DB_ENGINE=mysql`)
- **Image Processing**: Pillow

---

## 🚀 Quick Start Guide

### 1. Backend Setup & Startup
```powershell
# Navigate to backend
cd backend

# Install dependencies (if not already installed)
py -m pip install -r requirements.txt

# Run migrations & seed realistic luxury jewellery catalogue
py manage.py migrate
py -X utf8 seed_data.py

# Start Django development server on port 8000
py manage.py runserver 127.0.0.1:8000
```
*Backend API will be live at: `http://127.0.0.1:8000`*

### 2. Frontend Setup & Startup
```powershell
# In a separate terminal, navigate to frontend
cd frontend

# Install npm packages
npm install

# Start Vite client on port 5173
npm run dev -- --host
```
*Frontend will be live at: `http://localhost:5173`*

---

## 🔑 Demo Credentials

| Role | Email | Password | Access |
|---|---|---|---|
| **Store Admin** | `admin@aashapura.com` | `Admin@123` | Full access to Admin Dashboard (`/admin`), Gold Rate Manager, Product Vault, and Order Dispatch |
| **Customer** | `priya.sharma@example.com` | `Customer@123` | Customer Account, Order History, Saved Addresses, and Wishlist |

*(One-click demo buttons are provided on the Login page for instantaneous testing).*

---

## 🏷️ Active Promo Coupons

- `DIWALI10` — 10% discount on orders above ₹25,000 (Max discount ₹15,000)
- `WELCOME500` — Flat ₹500 off on first purchase above ₹10,000
- `AKSHAY15` — 15% discount on making charges and jewellery above ₹50,000
- `GOLD2026` — Flat ₹2,026 celebration discount on orders above ₹40,000

---

## 📜 Official Certifications & Compliance
- **BIS Hallmark License**: `HM/916/GOLD/2026` (Laser engraved with 6-digit HUID code)
- **IGI / SGL Diamond Authenticated**: Laboratory certified natural diamonds
- **GST Registered**: `27AAACA1234F1Z5` (Compliant with 3% statutory Indian gold tax)
