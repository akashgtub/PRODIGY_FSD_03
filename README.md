# AI-Driven Admin Dashboard for E-Commerce Platform

A real-time Admin Analytics Dashboard designed for E-Commerce platforms, providing centralized monitoring and management of business operations.

## 🚀 Features

- **Admin Dashboard**: Total users, products, vendors, and orders overview
- **Sales Analytics**: Most purchased products, sales trends, and performance metrics
- **Vendor Analysis**: Top-performing vendors and vendor-wise product performance
- **Customer Insights**: Customer activity tracking and purchase patterns
- **Data Visualization**: Interactive charts and graphs using Recharts
- **Filtering & Sorting**: Advanced data filtering by vendor, product, and date
- **Real-time Updates**: Live data processing and visualization

## 🛠 Technologies Used

### Frontend
- **React.js** with TypeScript
- **Recharts** for data visualization
- **TailwindCSS** for styling
- **Axios** for API calls

### Backend
- **FastAPI** (Python)
- **MongoDB** for data storage
- **Pydantic** for data validation
- **Motor** for async MongoDB operations

## 📋 Prerequisites

- Node.js (v16 or higher)
- Python (v3.8 or higher)
- MongoDB (running locally or MongoDB Atlas)

## 🛠 Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd AdminE-CommercePlatform
```

### 2. Backend Setup

```bash
cd backend
pip install -r requirements.txt
```

Create a `.env` file:
```env
MONGODB_URL=mongodb://localhost:27017
DATABASE_NAME=ecommerce_db
```

### 3. Frontend Setup

```bash
cd frontend
npm install
npm install axios recharts
```

### 4. Start MongoDB
Make sure MongoDB is running on `localhost:27017` or update the `.env` file with your MongoDB connection string.

### 5. Generate Sample Data
```bash
cd backend
python main.py
```
Then visit: `http://localhost:8000/api/database/generate-sample-data`

## 🚀 Running the Application

### Start Backend Server
```bash
cd backend
python main.py
```
Backend will run on: `http://localhost:8000`

### Start Frontend Development Server
```bash
cd frontend
npm start
```
Frontend will run on: `http://localhost:3000`

## 📊 API Endpoints

### Dashboard & Analytics
- `GET /api/dashboard/stats` - Overall dashboard statistics
- `GET /api/analytics/top-products` - Top-selling products
- `GET /api/analytics/top-vendors` - Top-performing vendors
- `GET /api/analytics/sales-trends` - Sales trends over time
- `GET /api/analytics/category-performance` - Performance by category

### Data Management
- `POST /api/database/generate-sample-data` - Generate sample data

## 🎯 Project Structure

```
AdminE-CommercePlatform/
├── backend/
│   ├── main.py              # FastAPI application
│   ├── models.py            # Pydantic models
│   ├── database.py          # Database operations
│   ├── routes.py            # API routes
│   ├── requirements.txt     # Python dependencies
│   └── .env.example        # Environment variables template
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   └── types/          # TypeScript types
│   └── package.json        # Node.js dependencies
└── README.md               # This file
```

## 🔧 Configuration

### MongoDB Collections
- **users**: Customer information
- **products**: Product catalog
- **vendors**: Vendor details
- **orders**: Order transactions

### Environment Variables
- `MONGODB_URL`: MongoDB connection string
- `DATABASE_NAME`: Database name

## 📈 Sample Data Features

The application includes realistic sample data generation:
- 5 vendors with ratings
- 10 products across 5 categories
- 20 customers
- 50 orders with various statuses
- Realistic pricing and quantities

## 🎨 UI Components

- **Dashboard Cards**: Key metrics overview
- **Bar Charts**: Product and vendor performance
- **Line Charts**: Sales trends over time
- **Data Tables**: Detailed analytics with sorting
- **Filter Controls**: Date range and category filters

## 🔮 Future Enhancements

- JWT Authentication for secure admin login
- Machine Learning for predictive analytics
- Real-time WebSocket updates
- Advanced reporting features
- Export functionality (PDF, Excel)
- Mobile responsive design

## 📝 License

This project is for educational purposes to demonstrate e-commerce analytics capabilities.

## 🤝 Contributing

Feel free to submit issues and enhancement requests!
