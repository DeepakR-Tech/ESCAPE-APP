const fs = require('fs');
const path = require('path');
const axios = require('axios');

// Read server/.env directly
const envPath = path.join(__dirname, '../server/.env');
const envContent = fs.readFileSync(envPath, 'utf8');

// Simple manual parser
const lines = envContent.split('\n');
let apiKey = '';
for (const line of lines) {
  if (line.startsWith('FAST2SMS_API_KEY=')) {
    apiKey = line.split('FAST2SMS_API_KEY=')[1].trim();
  }
}

const phoneNumber = '6374111924';
const otp = '999999';

console.log('Parsed API Key from File:', apiKey);
console.log('Sending via QUICK SMS (route: q) to:', phoneNumber);

// Fast2SMS Quick SMS API requires:
// - authorization
// - route: 'q'
// - message: your message body
// - numbers: recipient number
axios.get('https://www.fast2sms.com/dev/bulkV2', {
  params: {
    authorization: apiKey,
    route: 'q',
    message: `Your Escape Travel verification code is: ${otp}`,
    numbers: phoneNumber,
  },
  headers: { 'cache-control': 'no-cache' },
})
.then(response => {
  console.log('Success Response:', response.data);
})
.catch(err => {
  console.error('Error Response:', err.response?.data || err.message);
});
