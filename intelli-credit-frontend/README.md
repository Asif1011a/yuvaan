# Intelli-Credit - AI Credit Appraisal Engine

A React-based frontend for the AI-powered corporate credit appraisal system.

## Features

- **Data Ingestor**: Multi-format document upload and processing simulation
- **Research Agent**: External intelligence gathering and due diligence notes
- **Risk Scoring**: Five Cs of Credit analysis with explainable metrics
- **CAM Output**: Automated Credit Appraisal Memo generation

## Setup

1. Navigate to the project directory:
```bash
cd intelli-credit-frontend
```

2. Install dependencies (if not already done):
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
├── components/
│   ├── Header.js           # Top navigation bar
│   ├── HeroStrip.js        # Hero section
│   ├── StepsBar.js         # Progress steps navigation
│   ├── Sidebar.js          # Right sidebar with case info
│   ├── DataIngestor.js     # Document upload panel
│   ├── ResearchAgent.js    # Research and DD notes panel
│   ├── RiskScoring.js      # Risk analysis panel
│   └── CAMOutput.js        # Final CAM report panel
├── App.js                  # Main application component
├── App.css                 # All styles
└── index.js                # Entry point
```

## Workflow

1. **Data Ingestor**: Upload borrower documents and enter company details
2. **Research Agent**: Review external intelligence and add due diligence notes
3. **Risk Scoring**: Analyze Five Cs scores and risk flags
4. **CAM Output**: Generate and download final credit appraisal memo

## Technologies

- React 18
- CSS3 with custom properties
- Google Fonts (DM Sans, DM Serif Display, IBM Plex Mono)

## Notes

- This is a frontend prototype with simulated processing
- Backend integration points are ready for API connections
- All data is currently demo/hardcoded for presentation purposes
