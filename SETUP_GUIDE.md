# Intelli-Credit Setup Guide

## Prerequisites

1. **Node.js** (v16 or higher)
2. **MongoDB** (local or Atlas)
3. **OpenAI API Key**

---

## Backend Setup

### Step 1: Install MongoDB

**Option A - Local MongoDB:**
- Download from https://www.mongodb.com/try/download/community
- Install and start MongoDB service
- Default connection: `mongodb://localhost:27017`

**Option B - MongoDB Atlas (Cloud):**
- Create free account at https://www.mongodb.com/cloud/atlas
- Create cluster and get connection string
- Update `.env` with your connection string

### Step 2: Get OpenAI API Key

1. Go to https://platform.openai.com/api-keys
2. Create new API key
3. Copy the key (starts with `sk-`)

### Step 3: Configure Backend

1. Navigate to backend folder:
```bash
cd intelli-credit-backend
```

2. Update `.env` file:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/intelli-credit
OPENAI_API_KEY=sk-your-actual-key-here
NODE_ENV=development
```

3. Dependencies are already installed. If needed:
```bash
npm install
```

### Step 4: Start Backend

```bash
npm run dev
```

Or use the batch file:
```bash
start.bat
```

Backend will run on: `http://localhost:5000`

---

## Frontend Setup

### Step 1: Install Dependencies

```bash
cd intelli-credit-frontend
npm install
```

### Step 2: Start Frontend

```bash
npm start
```

Frontend will run on: `http://localhost:3000`

---

## Testing

### Test Backend API

Run the test script:
```bash
cd intelli-credit-backend
node test.js
```

### Test with Postman

1. Import `Intelli-Credit.postman_collection.json` into Postman
2. Test each endpoint sequentially
3. Replace `:caseId` with actual case ID from responses

---

## Workflow Test

1. Open frontend: `http://localhost:3000`
2. Create new case with company details
3. Upload sample documents (PDF/DOCX/XLSX)
4. Click "Ingest Data" - AI analyzes documents
5. Click "Conduct Research" - AI researches company
6. Add due diligence notes
7. Click "Calculate Risk Score" - AI scores risk
8. Click "Generate CAM" - AI creates report
9. Download CAM as Word document

---

## Troubleshooting

**MongoDB Connection Error:**
- Ensure MongoDB is running
- Check connection string in `.env`
- For Atlas, whitelist your IP address

**OpenAI API Error:**
- Verify API key is correct
- Check you have credits/billing enabled
- Ensure no extra spaces in `.env`

**Port Already in Use:**
- Change PORT in `.env` to different number
- Update frontend API URL in `creditService.js`

**File Upload Error:**
- Check `uploads/` folder exists
- Verify file size < 10MB
- Ensure file type is supported

---

## Project Structure

```
yuvaan/
├── intelli-credit-frontend/     # React frontend
│   ├── src/
│   │   ├── components/          # UI components
│   │   ├── services/            # API integration
│   │   ├── utils/               # Helper functions
│   │   └── App.js               # Main app
│   └── package.json
│
└── intelli-credit-backend/      # Node.js backend
    ├── src/
    │   ├── config/              # Database config
    │   ├── controllers/         # Business logic
    │   ├── models/              # MongoDB schemas
    │   ├── routes/              # API routes
    │   ├── services/            # AI services
    │   ├── middleware/          # File upload
    │   ├── utils/               # Document parser
    │   └── server.js            # Express server
    ├── uploads/                 # Uploaded files
    └── package.json
```

---

## Next Steps

1. ✅ Backend is ready and tested
2. ✅ Frontend is connected
3. 🔄 Test full workflow with sample data
4. 🚀 Deploy to production (optional)

For production deployment:
- Add authentication (JWT)
- Use environment-specific configs
- Deploy backend to AWS/Heroku
- Deploy frontend to Vercel/Netlify
- Use MongoDB Atlas for database
