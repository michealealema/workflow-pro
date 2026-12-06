const getResendClient = require('../config/email')

async function sendVerificationEmail(email, token) {
  const frontendUrl =
    process.env.FRONTEND_URL || 'http://localhost:5173'

  const verificationUrl =
    `${frontendUrl}/verify-email?token=${encodeURIComponent(token)}`

  const { data, error } = await getResendClient().emails.send({
    from: 'WorkFlow Pro <onboarding@resend.dev>',
    to: email,
    subject: 'Verify your WorkFlow Pro account',
    text: `Please verify your email by visiting: ${verificationUrl}`,
    html: `
      <h2>Welcome to WorkFlow Pro!</h2>
      <p>Thank you for creating an account.</p>
      <p>Please click the button below to verify your email.</p>
      <a href="${verificationUrl}"
         style="display:inline-block;padding:12px 20px;
         background:#2563eb;color:white;text-decoration:none;
         border-radius:6px;">
        Verify Email
      </a>
      <p>This verification link expires in 30 minutes.</p>
    `,
  })

  if (error) {
    console.error('Verification email delivery failed:', error.message)
    throw new Error('Unable to send verification email.')
  }

  console.log('Verification email accepted:', {
    id: data.id,
  })

  return data
}

module.exports = sendVerificationEmail