# FarmGuard Project Documentation

## 📋 Table of Contents

1. [Introduction](#introduction)
2. [Content](#content)
3. [Justify](#justify)
4. [Images](#images)
5. [Input Coding](#input-coding)
6. [Output](#output)
7. [Diagrams](#diagrams)

---

## 🎯 Introduction

FarmGuard is a comprehensive farm management system designed to monitor antimicrobial usage, track withdrawal periods, and ensure compliance with Maximum Residue Limits (MRL) in livestock farming. This documentation provides a complete overview of the project's architecture, features, and implementation details.

### 🎯 Project Overview

**FarmGuard** is a full-stack web application that helps farmers and agricultural professionals:
- Monitor antimicrobial drug usage
- Calculate withdrawal periods accurately
- Check compliance with safety standards
- Manage animal and farmer records
- Track antibiotic inventory
- Ensure food safety and regulatory compliance

### 🎯 Target Audience

- **Farm Owners**: Primary users for daily farm management
- **Veterinarians**: Medical professionals overseeing animal health
- **Regulatory Bodies**: Compliance monitoring and reporting
- **Agricultural Researchers**: Data analysis and research
- **Quality Assurance Teams**: Product safety verification

### 🎯 Problem Statement

Antimicrobial resistance (AMR) is a growing global health concern. In livestock farming, improper use of antibiotics can lead to:
- Residue contamination in meat and dairy products
- Development of antibiotic-resistant bacteria
- Violations of food safety regulations
- Economic losses from rejected products
- Consumer health risks

FarmGuard addresses these challenges by providing a systematic approach to antimicrobial usage management.

---

## 📚 Content

### 🏗️ System Architecture

#### **Frontend Architecture**
- **Framework**: React 18+ with Vite build tool
- **UI Library**: Material-UI (MUI) v5
- **Styling**: CSS-in-JS with custom theme system
- **State Management**: React Hooks and Context API
- **Routing**: React Router DOM v6
- **HTTP Client**: Axios for API communication

#### **Backend Architecture**
- **Runtime**: Node.js with Express.js framework
- **Database**: MySQL with mysql2 driver
- **API Design**: RESTful API architecture
- **Authentication**: JWT-based session management
- **Validation**: Input validation and sanitization
- **Error Handling**: Comprehensive error management

#### **Database Schema**

```sql
-- Farmers table
CREATE TABLE farmers (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    location VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Animals table
CREATE TABLE animals (
    id INT PRIMARY KEY AUTO_INCREMENT,
    farmer_id INT NOT NULL,
    type VARCHAR(100) NOT NULL,
    age INT NOT NULL,
    weight DECIMAL(10,2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (farmer_id) REFERENCES farmers(id)
);

-- Antibiotics table
CREATE TABLE antibiotics (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    withdrawal_days INT NOT NULL,
    mrl_value DECIMAL(10,4) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Drug usage table
CREATE TABLE drug_usage (
    id INT PRIMARY KEY AUTO_INCREMENT,
    animal_id INT NOT NULL,
    antibiotic_id INT NOT NULL,
    given_date DATE NOT NULL,
    safe_date DATE NOT NULL,
    dose VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (animal_id) REFERENCES animals(id),
    FOREIGN KEY (antibiotic_id) REFERENCES antibiotics(id)
);
```

### 🎯 Core Features

#### **1. Dashboard Module**
- **Real-time Statistics**: Live data visualization
- **Key Metrics**: Total farmers, animals, withdrawal status
- **Visual Indicators**: Color-coded status badges
- **Quick Actions**: Direct access to common tasks
- **Data Trends**: Historical usage patterns

#### **2. Farmer Management**
- **Farmer Registration**: Complete farmer profiles
- **Contact Management**: Phone and location tracking
- **Search Functionality**: Quick farmer lookup
- **Edit/Delete**: Full CRUD operations
- **Export Options**: Data export capabilities

#### **3. Animal Management**
- **Animal Registration**: Comprehensive animal profiles
- **Health Tracking**: Medical history and treatments
- **Growth Monitoring**: Age and weight tracking
- **Breed Management**: Categorization by type
- **Status Updates**: Real-time health status

#### **4. Antibiotic Database**
- **Drug Registry**: Complete antibiotic inventory
- **MRL Information**: Maximum Residue Limits
- **Withdrawal Periods**: Safety calculation data
- **Usage Guidelines**: Proper administration info
- **Regulatory Compliance**: Safety standards

#### **5. Drug Usage Tracking**
- **Administration Records**: Complete usage history
- **Withdrawal Calculations**: Automatic safe date computation
- **Compliance Monitoring**: MRL violation detection
- **Batch Tracking**: Group administration records
- **Reporting**: Usage analytics and insights

#### **6. MRL Compliance Checking**
- **Residue Testing**: Input test values
- **Compliance Verification**: Automatic MRL comparison
- **Violation Alerts**: Immediate safety warnings
- **Reporting System**: Compliance documentation
- **Risk Assessment**: Detailed analysis tools

### 🎨 User Interface Design

#### **Design System**
- **Color Palette**: ColorHunt palette (db1a1a, fff6f6, cc7c42, c687b)
- **Typography**: Modern Inter font family
- **Layout**: Clean, minimalist design
- **Components**: Material-UI component library
- **Responsiveness**: Mobile-first approach

#### **Navigation Structure**
- **Desktop**: Top navigation bar with centered menu items
- **Mobile**: Bottom navigation with icon-based menu
- **User Menu**: Profile and logout functionality
- **Active States**: Visual indication of current page

#### **Visual Hierarchy**
- **Headings**: Clear typographic scale (H1-H6)
- **Typography**: Consistent font weights and sizes
- **Spacing**: Systematic margin and padding
- **Color Coding**: Intuitive color associations

---

## 🎯 Justify

### 🎯 Business Justification

#### **Market Need**
The global antimicrobial resistance crisis affects millions of people annually. In agriculture:
- **70%** of antibiotics are used in livestock farming
- **AMR causes** 700,000 deaths annually
- **Economic Impact**: $20 billion in healthcare costs
- **Regulatory Pressure**: Stricter food safety standards

#### **Value Proposition**
FarmGuard addresses critical market needs:
- **Compliance**: Ensures regulatory adherence
- **Safety**: Protects public health
- **Efficiency**: Streamlines farm management
- **Traceability**: Complete usage tracking
- **Decision Support**: Data-driven insights

#### **ROI Benefits**
- **Risk Reduction**: Minimizes compliance violations
- **Cost Savings**: Prevents product rejections
- **Market Access**: Enables premium market entry
- **Brand Protection**: Demonstrates responsible practices
- **Operational Efficiency**: Reduces administrative overhead

### 🎯 Technical Justification

#### **Architecture Decisions**
- **React + Node.js**: Modern, scalable stack
- **MySQL**: Relational database for structured data
- **Material-UI**: Professional UI component library
- **REST API**: Standardized interface design
- **JWT Authentication**: Secure session management

#### **Implementation Benefits**
- **Scalability**: Handles growing data volumes
- **Maintainability**: Clean, modular codebase
- **Security**: Robust authentication and validation
- **Performance**: Optimized database queries
- **Accessibility**: WCAG compliant design

### 🎯 User Experience Justification

#### **User-Centered Design**
- **Intuitive Interface**: Natural navigation patterns
- **Visual Feedback**: Clear status indicators
- **Error Prevention**: Input validation and guidance
- **Mobile Support**: Responsive design for all devices
- **Accessibility**: Inclusive design principles

#### **Workflow Optimization**
- **Streamlined Processes**: Efficient data entry
- **Quick Actions**: Direct access to common tasks
- **Smart Defaults**: Pre-filled form data
- **Batch Operations**: Bulk data management
- **Real-time Updates**: Live status information

---

## 🖼️ Images

### 🎯 Application Screenshots

#### **Login Screen**
![Login Screen](images/login-screen.png)
*Clean, modern login interface with ColorHunt palette gradient background*

#### **Dashboard**
![Dashboard](images/dashboard.png)
*Comprehensive overview with real-time statistics and key metrics*

#### **Animal Management**
![Animal Management](images/animal-management.png)
*Clean card-based layout with animal information and management tools*

#### **Drug Usage Tracking**
![Drug Usage](images/drug-usage.png)
*Withdrawal period tracking with visual status indicators*

#### **MRL Compliance**
![MRL Check](images/mrl-check.png)
*Compliance checking interface with detailed violation alerts*

### 🎯 User Interface Components

#### **Navigation Bar**
![Navigation](images/navigation.png)
*Clean top navigation with centered menu items and user profile*

#### **Form Components**
![Forms](images/forms.png)
*Material-UI forms with icon inputs and validation*

#### **Status Cards**
![Status Cards](images/status-cards.png)
*Color-coded cards for different states and conditions*

#### **Interactive Elements**
![Interactive Elements](images/interactive.png)
*Hover effects, transitions, and micro-interactions*

### 🎯 Data Visualization

#### **Statistics Dashboard**
![Statistics](images/statistics.png)
*Real-time data visualization with color-coded metrics*

#### **Status Indicators**
![Status](images/status-indicators.png)
*Visual indicators for withdrawal periods and compliance*

#### **Progress Tracking**
![Progress](images/progress-tracking.png)
*Timeline views and progress indicators*

---

## 💻 Input Coding

### 🎯 Frontend Code Structure

#### **Project Organization**
```
farmguard_prototype/
├── client/                 # React frontend
│   ├── public/              # Static assets
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   │   ├── common/      # Shared components
│   │   │   │   ├── CleanAnimalsPage.jsx
│   │   │   │   ├── CleanDrugUsagePage.jsx
│   │   │   │   ├── InteractiveBackground.jsx
│   │   │   │   ├── MaterialUIDashboard.jsx
│   │   │   │   ├── MaterialUIFarmers.jsx
│   │   │   │   ├── MaterialUIAntibiotics.jsx
│   │   │   │   ├── MaterialUIMrlCheck.jsx
│   │   │   │   ├── SimpleNav.jsx
│   │   │   │   └── WorkingNav.jsx
│   │   │   ├── forms/         # Form components
│   │   │   ├── hooks/         # Custom hooks
│   │   │   ├── pages/         # Page components
│   │   │   ├── theme/         # Theme configuration
│   │   │   └── App.jsx       # Main application
│   ├── package.json
│   └── vite.config.js
├── server/                 # Node.js backend
│   ├── src/
│   │   ├── controllers/   # Route controllers
│   │   ├── routes/        # API routes
│   │   ├── models/        # Data models
│   │   ├── middleware/    # Express middleware
│   │   ├── db.js          # Database connection
│   │   └── index.js       # Server entry
│   └── package.json
└── database.sql             # Database schema
```

#### **Component Architecture**
```jsx
// Example: Clean Animals Page Component
import React, { useEffect, useState } from "react";
import {
  Box, Grid, Card, CardContent, Typography,
  TextField, Button, Select, MenuItem,
  FormControl, InputLabel, Chip, Avatar
} from '@mui/material';
import { Pets, Person, Add } from '@mui/icons-material';

const AnimalCard = ({ animal }) => (
  <Card sx={{ 
    height: '100%', 
    display: 'flex', 
    flexDirection: 'column',
    borderRadius: 3,
    border: '1px solid rgba(219, 26, 26, 0.1)',
    transition: 'all 0.2s ease',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 8px 25px rgba(219, 26, 26, 0.12)',
    }
  }}>
    <CardContent sx={{ flexGrow: 1, p: 3 }}>
      <Box display="flex" alignItems="center" gap={2} mb={3}>
        <Avatar sx={{ bgcolor: '#22c55e', width: 48, height: 48 }}>
          <Pets />
        </Avatar>
        <Box>
          <Typography variant="h6" fontWeight="600" color="#1a1a1a">
            #{animal.id}
          </Typography>
          <Typography variant="body2" color="#666666">
            {animal.type}
          </Typography>
        </Box>
      </Box>
      {/* Card content */}
    </CardContent>
  </Card>
);
```

#### **Theme Configuration**
```jsx
// Custom Material-UI theme with ColorHunt palette
const theme = createTheme({
  palette: {
    primary: {
      main: '#db1a1a',        // Deep red
      light: '#ff6b6b',       // Light red
      dark: '#b91c1c',        // Darker red
      contrastText: '#ffffff',
    },
    background: {
      default: '#fff6f6',     // Very light pink
      paper: '#ffffff',       // Pure white
    },
    // ... other color definitions
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 2px 8px rgba(219, 26, 26, 0.08)',
          borderRadius: 20,
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        },
      },
    },
    // ... other component overrides
  },
});
```

### 🎯 Backend Code Structure

#### **Controller Example**
```javascript
// Animal Controller
const getAnimals = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT a.*, f.name as farmer_name
      FROM animals a
      LEFT JOIN farmers f ON a.farmer_id = f.id
      ORDER BY a.created_at DESC
    `);
    
    res.json(rows);
  } catch (error) {
    console.error('Error fetching animals:', error);
    res.status(500).json({ error: 'Failed to fetch animals' });
  }
};

const createAnimal = async (req, res) => {
  try {
    const { farmer_id, type, age, weight } = req.body;
    
    const [result] = await db.query(`
      INSERT INTO animals (farmer_id, type, age, weight)
      VALUES (?, ?, ?, ?)
    `, [farmer_id, type, age, weight]);
    
    res.status(201).json({
      message: 'Animal created successfully',
      animal_id: result.insertId
    });
  } catch (error) {
    console.error('Error creating animal:', error);
    res.status(500).json({ error: 'Failed to create animal' });
  }
};
```

#### **API Routes**
```javascript
// Animal Routes
const express = require('express');
const router = express.Router();
const animalController = require('../controllers/animalController');

router.get('/', animalController.getAnimals);
router.post('/', animalController.createAnimal);
router.get('/:id', animalController.getAnimalById);

module.exports = router;
```

#### **Database Connection**
```javascript
// Database Configuration
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'farmguard',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = pool;
```

### 🎯 API Integration

#### **Frontend API Client**
```javascript
// API Configuration
import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Custom Hook for API Calls
const useApi = (url, options = {}) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get(url, options);
      setData(response.data);
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, fetchData };
};
```

#### **Error Handling**
```javascript
// Global Error Handler
const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      error: 'Validation Error',
      details: err.details
    });
  }
  
  if (err.name === 'UnauthorizedError') {
    return res.status(401).json({
      error: 'Unauthorized'
    });
  }
  
  return res.status(500).json({
    error: 'Internal Server Error'
  });
};
```

---

## 📊 Output

### 🎯 API Responses

#### **Success Response Format**
```json
{
  "id": 1,
  "farmer_id": 1,
  "type": "Cow",
  "age": 4,
  "weight": 320.50,
  "created_at": "2024-03-24T10:30:00.000Z",
  "farmer_name": "John Doe"
}
```

#### **Error Response Format**
```json
{
  "error": "Validation Error",
  "details": {
    "farmer_id": "Farmer ID is required",
    "type": "Animal type is required"
  }
}
```

#### **Dashboard Statistics**
```json
{
  "totalFarmers": 15,
  "totalAnimals": 45,
  "animalsUnderWithdrawal": 8,
  "totalViolations": 2
}
```

### 🎯 User Interface Output

#### **Login Response**
```javascript
// Successful Login
{
  "message": "Login successful!",
  "user": {
    "name": "Farm Administrator",
    "email": "admin@farmguard.com",
    "role": "admin"
  },
  "token": "eyJhbGciOiJIUzI1NiIsIn5cCI6Ijoi..."
}
```

#### **Form Validation**
```javascript
// Real-time Validation
{
  "farmer_id": "Farmer ID is required",
  "type": "Animal type is required",
  "age": "Age must be a positive number",
  "weight": "Weight must be a positive number"
}
```

#### **Status Updates**
```javascript
// Drug Usage Record
{
  "message": "Drug usage recorded!",
  "safe_date": "2024-04-10",
  "animal_id": 1,
  "antibiotic_name": "Amoxicillin",
  "withdrawal_days": 7
}
```

### 🎯 Data Export

#### **CSV Export Format**
```csv
ID,Farmer,Animal Type,Age,Weight,Created Date
1,John Doe,Cow,4,320.50,2024-03-24
2,Jane Smith,Goat,2,45.75,2024-03-24
3,Bob Johnson,Sheep,3,28.20,2024-03-24
```

#### **PDF Report**
```javascript
// Compliance Report
{
  "report_date": "2024-03-24",
  "total_animals": 45,
  "compliance_rate": "84.4%",
  "violations": 7,
  "recommendations": [
    "Review withdrawal periods for animals under treatment",
    "Increase MRL testing frequency",
    "Update farmer training on antimicrobial use"
  ]
}
```

---

## 📈 Diagrams

### 🎯 System Architecture Diagram

```mermaid
graph TB
    A[User] --> B[Frontend]
    B --> C[React App]
    C --> D[Material-UI Components]
    C --> E[API Client]
    E --> F[Backend API]
    F --> G[Express Server]
    G --> H[Controllers]
    H --> I[Database]
    I --> J[MySQL]
    
    subgraph "Frontend"
        C --> K[Login Page]
        C --> L[Dashboard]
        C --> M[Animals Page]
        C --> N[Drug Usage]
        C --> O[MRL Check]
        C --> P[Farmers]
        C --> Q[Antibiotics]
    end
    
    subgraph "Backend"
        F --> R[Animal Controller]
        F --> S[Farmer Controller]
        F --> T[Drug Controller]
        F --> U[MRL Controller]
        F --> V[Dashboard Controller]
    end
```

### 🎯 Database Schema Diagram

```mermaid
erDiagram
    RELATIONSHIP farmers {
        {id} PK
        {name} VARCHAR(255)
        {location} VARCHAR(255)
        {phone} VARCHAR(20)
        {created_at} TIMESTAMP
    }
    
    RELATIONSHIP animals {
        {id} PK
        {farmer_id} FK
        {type} VARCHAR(100)
        {age} INT
        {weight} DECIMAL(10,2)
        {created_at} TIMESTAMP
    }
    
    RELATIONSHIP antibiotics {
        {id} PK
        {name} VARCHAR(255)
        {withdrawal_days} INT
        {mrl_value} DECIMAL(10,4)
        {created_at} TIMESTAMP
    }
    
    RELATIONSHIP drug_usage {
        {id} PK
        {animal_id} FK
        {antibiotic_id} FK
        {given_date} DATE
        {safe_date} DATE
        {dose} VARCHAR(100)
        {created_at} TIMESTAMP
    }
    
    farmers ||--o{ animals } ||--o{ drug_usage }
    animals ||--|{ antibiotics }||--o{ drug_usage }
    antibiotics ||--o{ drug_usage }
```

### 🎯 User Flow Diagram

```mermaid
flowchart TD
    A[Start] --> B[Login Page]
    B --> C{Valid Credentials?}
    C -->|Yes| D[Dashboard]
    C -->|No| B
    D --> E[Navigation Menu]
    E --> F[Select Module]
    F --> G[Perform Actions]
    G --> H[Save/Submit]
    H --> I[Update Database]
    I --> J[View Results]
    J --> K[Logout]
    K --> L[End]
```

### 🎯 Data Flow Diagram

```mermaid
flowchart LR
    A[User Input] --> B[Form Validation]
    B --> C{API Request]
    C --> D[Controller]
    D --> E[Database Query]
    E --> F[Data Processing]
    F --> G[Business Logic]
    G --> H[Response]
    H --> I[UI Update]
    I --> J[User Feedback]
    
    subgraph "Database Operations"
        E --> K[SELECT Queries]
        E --> L[INSERT Operations]
        E --> M[UPDATE Operations]
        E --> N[DELETE Operations]
    end
    
    subgraph "Business Logic"
        G --> O[Withdrawal Calculation]
        G --> P[MRL Checking]
        G --> Q[Status Updates]
        G --> R[Notification System]
    end
```

### 🎯 Component Architecture

```mermaid
graph TD
    A[App Component] --> B[Theme Provider]
    B --> C[Navigation]
    B --> D[Router]
    D --> E[Page Components]
    
    subgraph "Page Components"
        E --> F[Dashboard]
        E --> G[Animals]
        E --> H[Drug Usage]
        E --> I[MRL Check]
        E --> J[Farmers]
        E --> K[Antibiotics]
    end
    
    subgraph "Shared Components"
        B --> L[Common Components]
        L --> M[Interactive Background]
        L --> N[Forms]
        L --> O[Cards]
        L --> P[Alerts]
    end
    
    subgraph "Data Layer"
        D --> Q[API Client]
        Q --> R[Custom Hooks]
        R --> S[State Management]
    end
```

### 🎯 Deployment Architecture

```mermaid
graph TB
    subgraph "Development"
        A[Developer] --> B[Git Repository]
        B --> C[Local Development]
        C --> D[React App]
        C --> E[Node Server]
        E --> F[MySQL Database]
    end
    
    subgraph "Production"
        G[CI/CD Pipeline] --> H[Build Process]
        H --> I[Static Assets]
        I --> J[Web Server]
        J --> K[Application Server]
        K --> L[Database Server]
        L --> M[MySQL Database]
    end
    
    subgraph "Infrastructure"
        N[Load Balancer] --> O[Web Servers]
        N --> P[Application Servers]
        P --> Q[Database Servers]
        Q --> R[MySQL Cluster]
    end
```

---

## 📋 Conclusion

The FarmGuard project represents a comprehensive solution for antimicrobial usage management in livestock farming. With its clean architecture, modern UI design, and robust feature set, it addresses critical needs in agricultural compliance and food safety.

### 🎯 Key Achievements

- **Professional UI**: Modern Material-UI design with ColorHunt palette
- **Clean Architecture**: Scalable full-stack application
- **Comprehensive Features**: Complete farm management system
- **User-Friendly**: Intuitive interface with clear navigation
- **Data-Driven**: Real-time statistics and insights
- **Compliance Focused**: MRL monitoring and reporting

### 🎯 Future Enhancements

- **Mobile App**: React Native mobile application
- **Advanced Analytics**: Predictive analytics for usage patterns
- **Integration**: Third-party system integrations
- **Multi-Tenant**: Support for multiple farms
- **API Documentation**: Comprehensive API documentation
- **Testing Suite**: Automated testing framework

FarmGuard is positioned to become an essential tool in modern agricultural operations, helping ensure food safety while maintaining farm productivity and regulatory compliance.
