# Intelli-Credit Backend

AI-powered credit appraisal system backend for Indian corporate lending.

## Features

- Document upload and parsing (PDF, DOCX, XLSX, TXT)
- AI-powered document analysis using OpenAI GPT-4
- Automated research and risk scoring
- Credit Appraisal Memorandum (CAM) generation
- RESTful API with MongoDB storage

## Tech Stack

- Node.js + Express
- MongoDB + Mongoose
- OpenAI GPT-4
- Multer (file uploads)
- PDF/DOCX/XLSX parsers

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables in `.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/intelli-credit
OPENAI_API_KEY=your_openai_api_key_here
NODE_ENV=development
```

3. Install and start MongoDB locally or use MongoDB Atlas

4. Start the server:
```bash
npm run dev
```

## API Endpoints

### Cases
- `POST /api/cases` - Create new case
- `GET /api/cases` - Get all cases
- `GET /api/cases/:caseId` - Get case by ID
- `PUT /api/cases/:caseId` - Update case
- `DELETE /api/cases/:caseId` - Delete case

### Document Processing
- `POST /api/cases/:caseId/upload` - Upload documents
- `POST /api/cases/:caseId/ingest` - Ingest and analyze documents
- `POST /api/cases/:caseId/research` - Conduct AI research
- `POST /api/cases/:caseId/score` - Calculate risk score
- `POST /api/cases/:caseId/cam` - Generate CAM report

### Health Check
- `GET /api/health` - Server health status

## Project Structure

```
intelli-credit-backend/
├── src/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   └── caseController.js
│   ├── models/
│   │   └── Case.js
│   ├── routes/
│   │   └── caseRoutes.js
│   ├── services/
│   │   └── aiService.js
│   ├── middleware/
│   │   └── upload.js
│   ├── utils/
│   │   └── documentParser.js
│   └── server.js
├── uploads/
├── .env
├── .gitignore
└── package.json
```

## Notes

- Ensure OpenAI API key is valid and has sufficient credits
- MongoDB must be running before starting the server
- Uploaded files are stored in `uploads/` directory
- Maximum file size: 10MB per file
- Maximum 10 files per upload
