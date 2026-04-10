const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    },
    tls: {
        rejectUnauthorized: false
    },
    family: 4 // Force IPv4 to avoid ENETUNREACH on IPv6
});

// Verify SMTP connection on startup
const verifyConnection = async () => {
    try {
        if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
            await transporter.verify();
            console.log('[Mail] ✓ SMTP connection verified');
        }
    } catch (error) {
        console.error('[Mail] ⚠️ SMTP verification failed:', error.message);
    }
};

verifyConnection();

exports.sendAlertEmail = async (deviceName, parameters) => {
    const { tds, temperature, turbidity } = parameters;
    
    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: process.env.ADMIN_EMAIL,
        subject: `⚠️ WATER QUALITY ALERT: ${deviceName}`,
        html: `
            <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
                <h2 style="color: #d32f2f;">Water Quality Alert Detected!</h2>
                <p>An automated scan has detected that water quality parameters at <strong>${deviceName}</strong> have exceeded safe thresholds.</p>
                
                <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
                    <thead>
                        <tr style="background-color: #f5f5f5;">
                            <th style="padding: 10px; border: 1px solid #ddd; text-align: left;">Parameter</th>
                            <th style="padding: 10px; border: 1px solid #ddd; text-align: left;">Current Value</th>
                            <th style="padding: 10px; border: 1px solid #ddd; text-align: left;">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td style="padding: 10px; border: 1px solid #ddd;">TDS Level</td>
                            <td style="padding: 10px; border: 1px solid #ddd;">${tds} mg/L</td>
                            <td style="padding: 10px; border: 1px solid #ddd; color: ${tds > 400 ? '#d32f2f' : '#388e3c'}; font-weight: bold;">
                                ${tds > 400 ? 'EXCEEDED' : 'NORMAL'}
                            </td>
                        </tr>
                        <tr>
                            <td style="padding: 10px; border: 1px solid #ddd;">Temperature</td>
                            <td style="padding: 10px; border: 1px solid #ddd;">${temperature} °C</td>
                            <td style="padding: 10px; border: 1px solid #ddd; color: ${temperature > 35 ? '#d32f2f' : '#388e3c'}; font-weight: bold;">
                                ${temperature > 35 ? 'EXCEEDED' : 'NORMAL'}
                            </td>
                        </tr>
                        <tr>
                            <td style="padding: 10px; border: 1px solid #ddd;">Turbidity</td>
                            <td style="padding: 10px; border: 1px solid #ddd;">${turbidity} NTU</td>
                            <td style="padding: 10px; border: 1px solid #ddd; color: ${turbidity > 5 ? '#d32f2f' : '#388e3c'}; font-weight: bold;">
                                ${turbidity > 5 ? 'EXCEEDED' : 'NORMAL'}
                            </td>
                        </tr>
                    </tbody>
                </table>
                
                <p style="margin-top: 20px;">Please take immediate action to inspect the water source and inform the community.</p>
                
                <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;">
                <p style="font-size: 12px; color: #777;">This is an automated message from the Jal Suraksha Monitoring System.</p>
            </div>
        `
    };

    try {
        const info = await transporter.sendMail(mailOptions);
        console.log(`✅ Alert email sent for ${deviceName} (ID: ${info.messageId})`);
        return { success: true, messageId: info.messageId };
    } catch (error) {
        console.error(`❌ Error sending alert email for ${deviceName}:`, error.message);
        console.error('   Details:', error.code, error.response);
        // Re-throw so callers can handle it
        throw error;
    }
};
