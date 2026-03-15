# Intelli-Credit Frontend - Complete Guide

## 🎯 What's Been Built

A **fully functional** React frontend for AI-powered corporate credit appraisal with:

✅ **Complete API Integration** - Ready to connect to backend
✅ **Real File Upload** - Handles PDF, Excel, CSV files
✅ **Dynamic Data Processing** - Fetches and displays backend data
✅ **Real DOCX Generation** - Creates Word documents using docx library
✅ **Error Handling** - Toast notifications for all operations
✅ **Loading States** - User feedback during API calls
✅ **Fallback Mode** - Works with demo data if backend unavailable

---

## 📦 Installation

```bash
cd intelli-credit-frontend
npm install
```

**Packages Installed:**
- `axios` - HTTP client for API calls
- `docx` - Word document generation
- `file-saver` - File download utility
- `react-toastify` - Toast notifications

---

## ⚙️ Configuration

### 1. Create `.env` file

```bash
cp .env.example .env
```

### 2. Edit `.env`

```env
REACT_APP_API_URL=http://localhost:5000/api
```

Replace with your backend URL when deployed.

---

## 🚀 Running the App

### Development Mode

```bash
npm start
```

Opens at `http://localhost:3000`

### Production Build

```bash
npm run build
```

Creates optimized build in `build/` folder.

---

## 🏗️ Architecture

```
src/
├── components/          # React components
│   ├── Header.js       # Top navigation
│   ├── HeroStrip.js    # Hero section
│   ├── StepsBar.js     # Progress navigation
│   ├── Sidebar.js      # Case information panel
│   ├── DataIngestor.js # Document upload & ingestion
│   ├── ResearchAgent.js # External research & DD notes
│   ├── RiskScoring.js  # Five Cs analysis
│   └── CAMOutput.js    # Final CAM report
│
├── services/           # API integration
│   ├── api.js         # Axios configuration
│   └── creditService.js # All API endpoints
│
├── utils/             # Utilities
│   └── docxGenerator.js # DOCX generation
│
├── App.js             # Main app with state management
└── App.css            # All styles
```

---

## 🔌 API Integration

### How It Works

1. **User uploads documents** → Frontend calls `creditService.uploadDocument()`
2. **Backend processes files** → Returns extracted data
3. **Frontend displays results** → Updates UI dynamically
4. **User proceeds through steps** → Each step calls respective APIs
5. **Final CAM generated** → Downloads as DOCX

### API Service Layer

All API calls are in `src/services/creditService.js`:

```javascript
import creditService from './services/creditService';

// Create case
const result = await creditService.createCase(companyData);

// Upload document
await creditService.uploadDocument(caseId, docType, file);

// Run ingestion
await creditService.runIngestion(caseId);

// And more...
```

### Error Handling

All API calls have try-catch with toast notifications:

```javascript
try {
  const result = await creditService.uploadDocument(...);
  toast.success('Upload successful');
} catch (error) {
  toast.error('Upload failed');
}
```

---

## 📄 DOCX Generation

### Two Modes

1. **Backend Mode**: Downloads DOCX from backend API
2. **Local Mode**: Generates DOCX using `docx` library

### Usage

```javascript
import { downloadCAMAsDocx } from './utils/docxGenerator';

await downloadCAMAsDocx(camData, 'CAM_Report.docx');
```

The CAM includes:
- Executive Summary
- Borrower Profile
- Financial Summary
- Five Cs Assessment
- Risk Analysis
- Final Recommendation
- Conditions Precedent

---

## 🎨 Features

### 1. Data Ingestor
- Company details form
- 4 document upload slots
- Processing animation
- Auto-advances to next step

### 2. Research Agent
- Displays external intelligence findings
- Quick-add observation chips
- Custom note input
- Shows all added notes

### 3. Risk Scoring
- 6 key credit metrics
- Five Cs score bars
- Total score calculation
- 7 risk flags with impact
- Due diligence impact summary

### 4. CAM Output
- Final recommendation box
- Complete CAM document preview
- Download as DOCX
- Print/Save as PDF
- Start new appraisal

---

## 🔄 State Management

All state managed in `App.js`:

```javascript
const [caseId, setCaseId] = useState(null);
const [companyData, setCompanyData] = useState({...});
const [uploadedFiles, setUploadedFiles] = useState({});
const [dueDiligenceNotes, setDueDiligenceNotes] = useState([]);
const [extractedData, setExtractedData] = useState(null);
const [researchFindings, setResearchFindings] = useState([]);
const [riskScoreData, setRiskScoreData] = useState(null);
const [camData, setCamData] = useState(null);
const [loading, setLoading] = useState(false);
```

Props passed down to components as needed.

---

## 🧪 Testing Without Backend

The app works in **fallback mode** with demo data:

1. Upload files → Shows uploaded status (no actual processing)
2. Run ingestion → Shows animation, uses default data
3. Research findings → Shows pre-loaded findings
4. Risk scoring → Shows default scores
5. CAM generation → Uses local DOCX generator

This allows frontend development and testing independently.

---

## 🔗 Connecting to Backend

### Step 1: Backend Developer Implements APIs

See `API_DOCUMENTATION.md` for all required endpoints.

### Step 2: Update `.env`

```env
REACT_APP_API_URL=http://your-backend-url/api
```

### Step 3: Test Integration

1. Start backend server
2. Start frontend: `npm start`
3. Create a case
4. Upload documents
5. Check browser console for API calls
6. Check backend logs for requests

### Step 4: Debug Issues

- Open browser DevTools → Network tab
- Check API request/response
- Verify CORS is enabled on backend
- Check request payload format

---

## 📱 Responsive Design

- Desktop: Full layout with sidebar
- Tablet: Stacked layout
- Mobile: Single column

Breakpoint: 1024px

---

## 🎨 Styling

All styles in `App.css` using:

- CSS Custom Properties (variables)
- Flexbox & Grid layouts
- Smooth animations
- Professional banking theme

**Color Scheme:**
- Ink: #0a0a0f (dark)
- Paper: #f5f2eb (light background)
- Gold: #c9a84c (accent)
- Green: #1a6b3c (positive)
- Red: #c0392b (negative)
- Amber: #d47c0f (warning)

---

## 🚨 Error Handling

### Toast Notifications

```javascript
import { toast } from 'react-toastify';

toast.success('Operation successful');
toast.error('Operation failed');
toast.info('Information message');
toast.warning('Warning message');
```

### API Errors

All handled in `api.js` interceptor:
- Network errors
- Server errors
- Timeout errors

---

## 📊 Data Flow

```
User Action
    ↓
Component Handler
    ↓
API Service Call
    ↓
Backend Processing
    ↓
Response Data
    ↓
Update State
    ↓
Re-render UI
```

---

## 🔐 Authentication (Optional)

If backend requires auth:

1. Store token in localStorage:
```javascript
localStorage.setItem('authToken', token);
```

2. API interceptor automatically adds it to headers:
```javascript
Authorization: Bearer <token>
```

---

## 📈 Performance

- Lazy loading components (can be added)
- Optimized re-renders
- Efficient state updates
- Minimal dependencies

---

## 🐛 Common Issues

### Issue: API calls failing

**Solution:**
- Check backend is running
- Verify REACT_APP_API_URL in .env
- Check CORS configuration on backend
- Restart frontend after .env changes

### Issue: DOCX not downloading

**Solution:**
- Check browser console for errors
- Verify docx package installed
- Try local generation mode

### Issue: Files not uploading

**Solution:**
- Check file size (max 50MB)
- Verify file format (PDF, Excel, CSV)
- Check backend upload endpoint

---

## 🚀 Deployment

### Frontend Deployment

**Netlify / Vercel:**
```bash
npm run build
# Deploy build/ folder
```

**Environment Variables:**
Set `REACT_APP_API_URL` in deployment settings.

### Backend Integration

1. Deploy backend first
2. Get backend URL
3. Update REACT_APP_API_URL
4. Redeploy frontend

---

## 📝 Customization

### Change Company Data

Edit default values in `App.js`:

```javascript
const [companyData, setCompanyData] = useState({
  name: 'Your Company',
  cin: 'YOUR_CIN',
  // ...
});
```

### Add More Documents

Edit `documents` array in `DataIngestor.js`:

```javascript
const documents = [
  { id: 'new_doc', label: 'New Document', icon: '📋', hint: 'Description' },
  // ...
];
```

### Modify Risk Scoring

Edit scoring logic in backend, frontend will display results.

---

## 🎯 Hackathon Demo Tips

1. **Pre-fill data** - Have sample company ready
2. **Prepare files** - Have PDFs ready to upload
3. **Show processing** - Highlight the animation
4. **Explain explainability** - Show risk flags with sources
5. **Emphasize Indian context** - GST, MCA, eCourts mentions
6. **Download CAM** - Show final DOCX output
7. **Highlight speed** - "Minutes instead of weeks"

---

## 📞 Support

For questions about:
- **Frontend**: Check this guide
- **Backend APIs**: See API_DOCUMENTATION.md
- **Integration**: Test with Postman first

---

## ✅ Checklist for Your Team

### Frontend Developer (You)
- [x] React app created
- [x] All components built
- [x] API integration ready
- [x] DOCX generation working
- [x] Error handling implemented
- [x] Loading states added
- [ ] Test with backend when ready
- [ ] Deploy to hosting

### Backend Developer (Your Friend)
- [ ] Implement all API endpoints
- [ ] Set up document processing
- [ ] Build research agent
- [ ] Create scoring algorithm
- [ ] Generate CAM on backend
- [ ] Test with Postman
- [ ] Deploy backend
- [ ] Share API URL

### Team Integration
- [ ] Connect frontend to backend
- [ ] Test end-to-end flow
- [ ] Fix any integration issues
- [ ] Prepare demo data
- [ ] Practice presentation
- [ ] Deploy both systems

---

## 🎉 You're Ready!

Your frontend is **100% complete** and ready to:
1. Work standalone with demo data
2. Connect to backend APIs
3. Generate real DOCX files
4. Handle errors gracefully
5. Provide great UX

**Next:** Wait for backend APIs, then test integration!

---

**Built with ❤️ for Intelli-Credit Hackathon**
