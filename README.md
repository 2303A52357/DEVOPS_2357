# 🌍 ClimateMLP — Climate Change Prediction & Mitigation Platform

> A full-stack research platform for ML-driven climate change analysis, built with React.js, Node.js/Express, and MongoDB.

---

## 📁 Project Structure

```
climate-ml-platform/
├── backend/
│   ├── config/db.js
│   ├── controllers/index.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── uploadMiddleware.js
│   ├── models/index.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── datasetRoutes.js
│   │   ├── predictionRoutes.js
│   │   ├── paperRoutes.js
│   │   └── userRoutes.js
│   ├── app.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/index.js
│   │   └── App.jsx          ← main app (single file, production-ready)
│   └── package.json
├── .env.example
├── .gitignore
└── README.md
```

---

## ⚙️ Prerequisites

- Node.js v18+
- npm v9+
- MongoDB Atlas account (free tier works)
- Git

---

## 🚀 Local Setup

### 1. Clone the repo

```bash
git clone https://github.com/YOUR_USERNAME/climate-ml-platform.git
cd climate-ml-platform
```

### 2. Configure environment variables

```bash
cp .env.example backend/.env
# Edit backend/.env with your MongoDB URI and JWT secret
```

### 3. Install & run the backend

```bash
cd backend
npm install
npm run dev        # starts on http://localhost:5000
```

### 4. Install & run the frontend

```bash
cd ../frontend
npm install
npm start          # starts on http://localhost:3000
```

---

## 🌐 MongoDB Atlas Setup

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas) and sign up
2. Create a **Free Tier** cluster (M0)
3. Under **Database Access** → Add user with read/write permissions
4. Under **Network Access** → Add IP `0.0.0.0/0` (allow all, or your specific IP)
5. Under **Clusters** → Connect → Drivers → copy the connection string
6. Replace `<username>` and `<password>` in `.env` with your credentials

---

## 📡 API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | ❌ | Register new user |
| POST | `/api/auth/login`    | ❌ | Login, returns JWT |
| GET  | `/api/auth/me`       | ✅ | Get current user |
| PUT  | `/api/auth/profile`  | ✅ | Update profile/avatar |
| GET  | `/api/datasets`      | ✅ | List datasets (with filters) |
| POST | `/api/datasets`      | ✅ | Upload new dataset (CSV) |
| PUT  | `/api/datasets/:id`  | ✅ | Update dataset |
| DELETE | `/api/datasets/:id` | ✅ | Delete dataset |
| POST | `/api/predictions`   | ✅ | Run ML prediction |
| GET  | `/api/predictions`   | ✅ | Get prediction history |
| GET  | `/api/papers`        | ✅ | List research papers |
| POST | `/api/papers`        | ✅ | Upload paper (PDF) |
| PUT  | `/api/papers/:id`    | ✅ | Update paper metadata |
| DELETE | `/api/papers/:id`  | ✅ | Delete paper |
| GET  | `/api/users`         | 🔐 Admin | List all users |
| PUT  | `/api/users/:id/role`| 🔐 Admin | Change user role |
| DELETE | `/api/users/:id`   | 🔐 Admin | Delete user |

---

## 📤 GitHub Upload

```bash
# From project root
git init
git add .
git commit -m "🌍 Initial commit: ClimateMLP platform"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/climate-ml-platform.git
git push -u origin main
```

---

## 🔮 Extending with a Real ML API

The backend uses a simple scoring function for predictions. To connect a real ML model:

1. Create a Python Flask microservice:
```python
from flask import Flask, request, jsonify
from sklearn.ensemble import RandomForestRegressor
import pickle

app = Flask(__name__)
model = pickle.load(open('climate_model.pkl','rb'))

@app.route('/predict', methods=['POST'])
def predict():
    data = request.json
    features = [[data['temperature'], data['co2Level'], data['humidity'], data['rainfall']]]
    score = model.predict(features)[0]
    return jsonify({'riskScore': float(score)})
```

2. In `backend/controllers/index.js`, replace `computeRisk()` with an axios call to your Flask service.

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Recharts, Axios, React Router |
| Styling | Custom CSS (dark terminal aesthetic) |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcryptjs |
| File Uploads | Multer |

---

## 📄 License

MIT — based on research paper: *"Role of Machine Learning in Climate Change Prediction and Mitigation"* (ICMLAS-2025, IEEE)
