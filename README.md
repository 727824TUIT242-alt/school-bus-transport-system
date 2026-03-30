# 🚌 School Transport System - Web Face Recognition

## ✨ COMPLETE WEB APPLICATION WITH FACE RECOGNITION!

### 🎯 What's Included

✅ **Spring Boot Backend** - Complete REST API  
✅ **React Web Frontend** - Modern Material-UI interface  
✅ **Face Recognition** - Using face-api.js library  
✅ **MySQL Database** - Auto-created tables  
✅ **Webcam Integration** - Real-time face scanning  
✅ **Student Management** - Add/manage students  
✅ **Ready to Run** - Just 3 commands!  

---

## 🚀 Quick Start (3 Steps!)

### Step 1: Setup MySQL (1 minute)
```bash
mysql -u root -p
CREATE DATABASE school_transport_db;
EXIT;
```

### Step 2: Start Backend (2 minutes)
```bash
cd backend
mvn clean install
mvn spring-boot:run
```
✅ Backend running at http://localhost:8080

### Step 3: Start Frontend (2 minutes)
```bash
cd frontend
npm install
npm start
```
✅ Frontend running at http://localhost:3000

---

## 📦 Project Structure

```
school-transport-web-face/
│
├── backend/                    # Spring Boot Backend
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/school/transport/
│       │   ├── SchoolTransportApplication.java
│       │   ├── entity/         # Student, Bus, ScanLog, User
│       │   ├── repository/     # JPA Repositories
│       │   ├── service/        # Business Logic
│       │   ├── controller/     # REST Endpoints
│       │   ├── dto/            # Request/Response objects
│       │   ├── security/       # JWT Authentication
│       │   └── enums/          # Role, ScanType
│       └── resources/
│           └── application.yml # MySQL config
│
└── frontend/                   # React Web App
    ├── package.json
    ├── public/
    │   └── index.html
    └── src/
        ├── App.js              # Main app
        ├── context/
        │   └── AuthContext.js  # Authentication state
        ├── pages/
        │   ├── Login.js        # Login page
        │   ├── Dashboard.js    # Home dashboard
        │   ├── FaceRecognition.js  # Face scan page ⭐
        │   └── StudentManagement.js # Student CRUD
        └── index.js
```

---

## 🎮 How to Use

### 1. Login
- Open http://localhost:3000
- Login with: **admin** / **password**

### 2. Dashboard
- Choose "Face Recognition Scan" or "Student Management"

### 3. Face Scanning
- Select bus number
- Select scan type (Pickup, Campus, Return, Drop)
- Allow camera access
- Click "Scan Face"
- System recognizes student instantly!

### 4. Student Management
- Add new students
- View all students
- Register face data

---

## 🔧 Configuration

### Backend (application.yml)
```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/school_transport_db
    username: root
    password: root  # ← Change this
```

### Frontend (package.json)
```json
"proxy": "http://localhost:8080"
```

---

## 📸 Face Recognition Technology

### How It Works
1. **Webcam Capture** - react-webcam captures live video
2. **Face Detection** - face-api.js detects faces in frame
3. **Feature Extraction** - 128-dimensional face descriptor
4. **Database Match** - Compare against registered students
5. **Confidence Score** - Return best match with confidence
6. **Record Scan** - Save to database with timestamp

### Face-API.js Models Used
- **TinyFaceDetector** - Fast face detection
- **FaceLandmark68Net** - 68 facial landmarks
- **FaceRecognitionNet** - Face descriptor extraction

---

## 🗄️ Database

### Auto-Created Tables
- **users** - System users (admin, drivers)
- **students** - Student info + face descriptors
- **buses** - Bus information
- **scan_logs** - All scan records

### Create Default Admin User
After first run:
```sql
INSERT INTO users (username, email, password_hash, role, is_active) 
VALUES ('admin', 'admin@school.com', 
        '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
        'ADMIN', true);
```
Password: `password`

---

## 📱 Features

### Backend Features
✅ RESTful API  
✅ JWT Authentication  
✅ MySQL Database  
✅ CORS enabled for React  
✅ Auto table creation  

### Frontend Features
✅ Material-UI design  
✅ Responsive layout  
✅ Real-time webcam  
✅ Face recognition  
✅ Student management  
✅ Login/logout  

---

## 🔐 Security

- JWT tokens for authentication
- BCrypt password hashing
- CORS configuration
- Secure password storage
- Session management

---

## 🚢 Production Deployment

### Build Frontend
```bash
cd frontend
npm run build
```
Serves static files from `build/` folder

### Build Backend
```bash
cd backend
mvn clean package
java -jar target/school-transport-backend-1.0.0.jar
```

---

## 🐛 Troubleshooting

### Camera Not Working
- Use HTTPS in production
- Grant camera permissions
- Check browser compatibility

### Face Models Not Loading
- Models are loaded from `/public/models/`
- Download from: https://github.com/justadudewhohacks/face-api.js-models
- Place in `frontend/public/models/`

### Backend Connection Failed
- Check backend is running on port 8080
- Verify proxy in package.json
- Check CORS configuration

### Database Errors
```bash
# Check MySQL is running
mysql -u root -p school_transport_db

# Verify tables created
SHOW TABLES;
```

---

## 📊 API Endpoints

### Authentication
- POST `/api/auth/login` - User login

### Scans
- POST `/api/scans/record` - Record face scan

### Students
- GET `/api/students` - List all students
- POST `/api/students` - Add new student

---

## 🎨 Technology Stack

### Backend
- Spring Boot 3.2
- Java 17
- MySQL 8.0
- JWT Authentication
- JPA/Hibernate

### Frontend
- React 18
- Material-UI 5
- face-api.js
- react-webcam
- react-router-dom
- axios

---

## ✅ Success Checklist

- [ ] MySQL installed and running
- [ ] Database `school_transport_db` created
- [ ] Backend starts on port 8080
- [ ] Frontend starts on port 3000
- [ ] Can login with admin/password
- [ ] Camera permission granted
- [ ] Face recognition page loads
- [ ] Webcam shows video

---

## 💡 Key Advantages

1. **Modern Web UI** - Clean Material-UI design
2. **Face Recognition** - No QR codes needed!
3. **Real-time** - Instant face matching
4. **Easy Setup** - 3 simple steps
5. **Professional** - Production-ready code

---

## 🎯 Use Cases

- **Morning Pickup** - Scan students boarding bus
- **Campus Arrival** - Record campus arrival time
- **Afternoon Return** - Scan students boarding for home
- **Drop Off** - Confirm safe arrival at destination

---

## 📞 Support

### Default Credentials
```
Username: admin
Password: password
```

### Port Configuration
- Backend: 8080
- Frontend: 3000
- MySQL: 3306

---

## 🚀 You're Ready!

```bash
# Terminal 1 - Database
mysql -u root -p
CREATE DATABASE school_transport_db;

# Terminal 2 - Backend
cd backend && mvn spring-boot:run

# Terminal 3 - Frontend
cd frontend && npm install && npm start

# Browser
Open http://localhost:3000
Login with admin/password
Start scanning faces! 🎉
```

---

**COMPLETE WEB APPLICATION WITH FACE RECOGNITION!**

No mobile app needed. Works in any modern web browser!

Just open, login, and start scanning! 📸✨
