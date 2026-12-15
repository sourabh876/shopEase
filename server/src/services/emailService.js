import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT),
  secure: process.env.EMAIL_SECURE === 'true',

  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
})

// Escape customer-provided values before inserting them into HTML.
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, character => {
    const entities = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }

    return entities[character]
  })
}

export async function sendOrderConfirmationEmail(order, invoiceBuffer) {
  const customerName = escapeHtml(order.shippingAddress.name)

  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: order.shippingAddress.email,

    subject: `ShopEase Order Confirmation - ${order._id}`,

    html: `
      <h2>Thank you for shopping with ShopEase!</h2>

      <p>Hello ${customerName},</p>

      <p>Your order has been successfully placed.</p>

      <p>
        <strong>Order ID:</strong> ${order._id}
      </p>

      <p>
        <strong>Order Total:</strong>
        INR ${Number(order.totalAmount).toFixed(2)}
      </p>

      <p>
        <strong>Payment Method:</strong>
        ${escapeHtml(order.paymentMethod)}
      </p>

      <p>
        Your invoice is attached to this email as a PDF.
      </p>

      <p>Thank you,<br />ShopEase Team</p>
    `,

    attachments: [
      {
        filename: `invoice-${order._id}.pdf`,
        content: invoiceBuffer,
        contentType: 'application/pdf'
      }
    ]
  })
}


export async function sendOTPEmail({ to, otp, purpose }) {
  const purposeText =
    purpose === 'registration'
      ? 'verify your email address'
      : 'reset your ShopEase password'

  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to,

    subject:
      purpose === 'registration'
        ? 'ShopEase - Email Verification OTP'
        : 'ShopEase - Password Reset OTP',

    html: `
      <div style="font-family: Arial, sans-serif; max-width: 520px; margin: auto;">
        <h2 style="color: #172554;">ShopEase</h2>

        <p>Hello,</p>

        <p>Use the following OTP to ${purposeText}.</p>

        <div style="
          background: #f1f5f9;
          padding: 20px;
          text-align: center;
          border-radius: 10px;
          margin: 24px 0;
        ">
          <h1 style="
            letter-spacing: 8px;
            color: #172554;
            margin: 0;
          ">${otp}</h1>
        </div>

        <p>This OTP expires in 5 minutes.</p>

        <p>If you did not request this, you can ignore this email.</p>

        <p>Thanks,<br />ShopEase Team</p>
      </div>
    `
  })
}
