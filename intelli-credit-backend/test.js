const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';

async function testBackend() {
  console.log('🧪 Testing Intelli-Credit Backend...\n');

  try {
    // Test 1: Health Check
    console.log('1️⃣ Testing health endpoint...');
    const health = await axios.get(`${BASE_URL}/health`);
    console.log('✅ Health check:', health.data);

    // Test 2: Create Case
    console.log('\n2️⃣ Creating new case...');
    const newCase = await axios.post(`${BASE_URL}/cases`, {
      companyName: 'Test Corp Ltd',
      loanAmount: 5000000,
      purpose: 'Working capital expansion'
    });
    console.log('✅ Case created:', newCase.data.data.caseId);
    const caseId = newCase.data.data.caseId;

    // Test 3: Get All Cases
    console.log('\n3️⃣ Fetching all cases...');
    const allCases = await axios.get(`${BASE_URL}/cases`);
    console.log('✅ Total cases:', allCases.data.data.length);

    // Test 4: Get Case by ID
    console.log('\n4️⃣ Fetching case by ID...');
    const caseById = await axios.get(`${BASE_URL}/cases/${caseId}`);
    console.log('✅ Case retrieved:', caseById.data.data.companyName);

    // Test 5: Update Case
    console.log('\n5️⃣ Updating case...');
    const updated = await axios.put(`${BASE_URL}/cases/${caseId}`, {
      dueDiligenceNotes: 'Test notes added'
    });
    console.log('✅ Case updated successfully');

    console.log('\n✨ All tests passed! Backend is working correctly.\n');
  } catch (error) {
    console.error('❌ Test failed:', error.response?.data || error.message);
  }
}

testBackend();
