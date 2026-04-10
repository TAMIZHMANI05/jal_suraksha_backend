const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const { sendAlertEmail } = require('./src/utils/mail');

const testEmail = async () => {
    try {
        console.log('\n📧 Testing email alert system...');
        console.log(`EMAIL_USER: ${process.env.EMAIL_USER ? '✓ Set' : '❌ MISSING'}`);
        console.log(`EMAIL_PASS: ${process.env.EMAIL_PASS ? '✓ Set' : '❌ MISSING'}`);
        console.log(`ADMIN_EMAIL: ${process.env.ADMIN_EMAIL ? '✓ Set' : '❌ MISSING'}`);
        
        console.log('\n💌 Sending test email with mock sensor data...');
        console.log('   Device: TEST_DEVICE_IPV4');
        console.log('   TDS: 402 mg/L (threshold: 500)');
        console.log('   Temperature: 45°C (threshold: 35)');
        console.log('   Turbidity: 20 NTU (threshold: 5)');
        
        await sendAlertEmail('TEST_DEVICE_IPV4', { tds: 402, temperature: 45, turbidity: 20 });
        console.log('\n✅ Email sent successfully!');
    } catch (error) {
        console.error('\n❌ FAILED TO SEND EMAIL:', error.message);
        console.error('\nFull error:', error);
        process.exit(1);
    }
};

testEmail();
