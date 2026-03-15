# Test Your Full Stack Application

## ✅ System Status
- Backend: Running on http://localhost:5000
- Frontend: Running on http://localhost:3000
- MongoDB: Connected
- OpenAI: Configured

## 🧪 Test the Integration

### Step 1: Open Frontend
Go to: http://localhost:3000

### Step 2: Open Browser DevTools
Press F12 → Go to "Network" tab

### Step 3: Create a Case
1. Fill in company details (or use the pre-filled data)
2. Click "Next" or upload documents
3. Watch the Network tab - you'll see API calls to:
   - POST http://localhost:5000/api/cases

### Step 4: Upload Documents
1. Upload any PDF, DOCX, or XLSX file
2. Watch Network tab for:
   - POST http://localhost:5000/api/cases/:caseId/upload

### Step 5: Test AI Features

**Ingest Data:**
- Click "Ingest Data" button
- Backend will parse documents and extract data
- AI analyzes content
- Check Network tab: POST /api/cases/:caseId/ingest

**Conduct Research:**
- Click "Conduct Research"
- AI researches company using GPT-4
- Check Network tab: POST /api/cases/:caseId/research

**Calculate Risk Score:**
- Add due diligence notes
- Click "Calculate Risk Score"
- AI calculates comprehensive risk scores
- Check Network tab: POST /api/cases/:caseId/score

**Generate CAM:**
- Click "Generate CAM"
- AI creates full Credit Appraisal Memorandum
- Check Network tab: POST /api/cases/:caseId/cam

### Step 6: Verify in MongoDB
1. Open MongoDB Compass
2. Connect to: mongodb://127.0.0.1:27017
3. Look for database: "intelli-credit"
4. Check collection: "cases"
5. You'll see your case data stored!

## 🎯 What's Different Now?

**Before (Without Backend):**
- Just UI with dummy data
- No real processing
- Data lost on refresh

**Now (With Backend):**
- Real AI processing with GPT-4
- Document parsing and analysis
- Data persisted in MongoDB
- Professional CAM generation

## 📊 Monitor Backend Activity

Watch your backend terminal - you'll see:
- API requests coming in
- MongoDB queries
- Processing logs
- Any errors (if they occur)

## 🐛 If Something Goes Wrong

Check:
1. Backend terminal for errors
2. Browser console (F12 → Console tab)
3. Network tab for failed requests
4. MongoDB Compass for data

Enjoy your AI-powered credit appraisal system! 🚀
