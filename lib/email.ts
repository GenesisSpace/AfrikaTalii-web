// Email service configuration
const EMAIL_SERVICE_URL = process.env.EMAIL_SERVICE_URL || "https://api.resend.com/emails"
const EMAIL_API_KEY = process.env.RESEND_API_KEY || ""

export async function sendEmail(to: string, subject: string, html: string) {
  if (!EMAIL_API_KEY) {
    console.log("Email would be sent to:", to)
    console.log("Subject:", subject)
    console.log("Content:", html)
    return { success: true, message: "Email logged (no API key configured)" }
  }

  try {
    const response = await fetch(EMAIL_SERVICE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${EMAIL_API_KEY}`,
      },
      body: JSON.stringify({
        from: "Afrika Talii <noreply@afrikatalii.org>",
        to: [to],
        subject,
        html,
      }),
    })

    if (!response.ok) {
      throw new Error(`Email service responded with status: ${response.status}`)
    }

    const result = await response.json()
    return { success: true, data: result }
  } catch (error) {
    console.error("Email sending failed:", error)
    return { success: false, error: error instanceof Error ? error.message : "Unknown error" }
  }
}

export function generateBookingConfirmationEmail(
  name: string,
  destination: string,
  tourPackage: string,
  travelDate: string,
  numberOfPeople: number,
) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <title>Booking Confirmation - Afrika Talii</title>
        <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #dc2626, #ea580c); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; }
            .booking-details { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #dc2626; }
            .footer { text-align: center; margin-top: 30px; color: #666; }
            .button { display: inline-block; background: #dc2626; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 10px 0; }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>🌍 Afrika Talii</h1>
                <h2>Booking Confirmation</h2>
            </div>
            <div class="content">
                <p>Dear ${name},</p>
                
                <p>Thank you for choosing Afrika Talii for your Tanzania adventure! We've received your booking request and are excited to help you create unforgettable memories.</p>
                
                <div class="booking-details">
                    <h3>📋 Booking Details</h3>
                    <p><strong>Destination:</strong> ${destination}</p>
                    <p><strong>Tour Package:</strong> ${tourPackage}</p>
                    <p><strong>Travel Date:</strong> ${new Date(travelDate).toLocaleDateString()}</p>
                    <p><strong>Number of People:</strong> ${numberOfPeople}</p>
                </div>
                
                <h3>🔄 What happens next?</h3>
                <ul>
                    <li>Our travel specialists will contact you within 24 hours</li>
                    <li>We'll discuss your itinerary and finalize all details</li>
                    <li>You'll receive a detailed travel package with pricing</li>
                    <li>Payment and travel documentation information will be provided</li>
                </ul>
                
                <p>If you have any immediate questions, please don't hesitate to contact us:</p>
                <p>📧 Email: info@afrikatalii.org<br>
                📞 Phone: +255 XXX XXX XXX</p>
                
                <p>We look forward to welcoming you to Tanzania!</p>
                
                <p>Best regards,<br>
                <strong>The Afrika Talii Team</strong></p>
            </div>
            <div class="footer">
                <p>© 2024 Afrika Talii. All rights reserved.</p>
                <p>Sustainable Tourism & Conservation</p>
            </div>
        </div>
    </body>
    </html>
  `
}

export function generateMembershipConfirmationEmail(name: string, membershipType: string) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <title>Membership Application - Afrika Talii</title>
        <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #dc2626, #ea580c); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; }
            .membership-details { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #dc2626; }
            .footer { text-align: center; margin-top: 30px; color: #666; }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>🌍 Afrika Talii</h1>
                <h2>Membership Application Received</h2>
            </div>
            <div class="content">
                <p>Dear ${name},</p>
                
                <p>Thank you for your interest in joining Afrika Talii! We've received your membership application and are excited about your commitment to sustainable tourism and conservation in Africa.</p>
                
                <div class="membership-details">
                    <h3>📋 Application Details</h3>
                    <p><strong>Membership Type:</strong> ${membershipType}</p>
                    <p><strong>Status:</strong> Under Review</p>
                </div>
                
                <h3>🔄 Next Steps</h3>
                <ul>
                    <li>Our team will review your application within 3-5 business days</li>
                    <li>We may contact you for additional information if needed</li>
                    <li>You'll receive a confirmation email once your membership is approved</li>
                    <li>Welcome materials and membership benefits will be sent upon approval</li>
                </ul>
                
                <p>If you have any questions about your application, please contact us:</p>
                <p>📧 Email: membership@afrikatalii.org<br>
                📞 Phone: +255 XXX XXX XXX</p>
                
                <p>Thank you for joining our mission to promote sustainable tourism and conservation!</p>
                
                <p>Best regards,<br>
                <strong>The Afrika Talii Membership Team</strong></p>
            </div>
            <div class="footer">
                <p>© 2024 Afrika Talii. All rights reserved.</p>
                <p>Sustainable Tourism & Conservation</p>
            </div>
        </div>
    </body>
    </html>
  `
}

export function generateContactConfirmationEmail(name: string, subject: string) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <title>Message Received - Afrika Talii</title>
        <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #dc2626, #ea580c); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; }
            .message-details { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #dc2626; }
            .footer { text-align: center; margin-top: 30px; color: #666; }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>🌍 Afrika Talii</h1>
                <h2>Message Received</h2>
            </div>
            <div class="content">
                <p>Dear ${name},</p>
                
                <p>Thank you for contacting Afrika Talii! We've received your message and appreciate your interest in our work.</p>
                
                <div class="message-details">
                    <h3>📋 Your Message</h3>
                    <p><strong>Subject:</strong> ${subject}</p>
                    <p><strong>Status:</strong> Received and under review</p>
                </div>
                
                <p>Our team will review your message and respond within 24-48 hours. If your inquiry is urgent, please don't hesitate to call us directly.</p>
                
                <p>📧 Email: info@afrikatalii.org<br>
                📞 Phone: +255 XXX XXX XXX</p>
                
                <p>Thank you for your interest in Afrika Talii!</p>
                
                <p>Best regards,<br>
                <strong>The Afrika Talii Team</strong></p>
            </div>
            <div class="footer">
                <p>© 2024 Afrika Talii. All rights reserved.</p>
                <p>Sustainable Tourism & Conservation</p>
            </div>
        </div>
    </body>
    </html>
  `
}

export function generateDonationConfirmationEmail(name: string, amount: number, currency: string, purpose: string) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <title>Donation Confirmation - Afrika Talii</title>
        <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #16a34a, #15803d); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; }
            .donation-details { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #16a34a; }
            .footer { text-align: center; margin-top: 30px; color: #666; }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>🌍 Afrika Talii</h1>
                <h2>Thank You for Your Donation!</h2>
            </div>
            <div class="content">
                <p>Dear ${name},</p>
                
                <p>Thank you for your generous donation to Afrika Talii! Your contribution helps us continue our mission of promoting sustainable tourism and conservation across Africa.</p>
                
                <div class="donation-details">
                    <h3>💝 Donation Details</h3>
                    <p><strong>Amount:</strong> ${currency} ${amount}</p>
                    <p><strong>Purpose:</strong> ${purpose}</p>
                    <p><strong>Date:</strong> ${new Date().toLocaleDateString()}</p>
                    <p><strong>Receipt ID:</strong> AT-${Date.now()}</p>
                </div>
                
                <p>Your donation will be used to support our ${purpose.toLowerCase()} initiatives. We'll send you updates on how your contribution is making a difference.</p>
                
                <p>A formal receipt for tax purposes will be sent to you separately within 2-3 business days.</p>
                
                <p>If you have any questions about your donation, please contact us at donations@afrikatalii.org</p>
                
                <p>With gratitude,<br>
                <strong>The Afrika Talii Team</strong></p>
            </div>
            <div class="footer">
                <p>© 2024 Afrika Talii. All rights reserved.</p>
                <p>Afrika Talii is a registered non-profit organization committed to sustainable development in Africa.</p>
            </div>
        </div>
    </body>
    </html>
  `
}

export function generateDonationReceiptEmail(name: string, amount: number, donationType: string) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <title>Donation Receipt - Afrika Talii</title>
        <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #dc2626, #ea580c); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; }
            .donation-details { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #dc2626; }
            .footer { text-align: center; margin-top: 30px; color: #666; }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>🌍 Afrika Talii</h1>
                <h2>Donation Receipt</h2>
            </div>
            <div class="content">
                <p>Dear ${name},</p>
                
                <p>Thank you for your generous donation to Afrika Talii! Your contribution helps us continue our mission of promoting sustainable tourism and conservation across Africa.</p>
                
                <div class="donation-details">
                    <h3>💝 Donation Details</h3>
                    <p><strong>Amount:</strong> $${amount.toFixed(2)}</p>
                    <p><strong>Type:</strong> ${donationType}</p>
                    <p><strong>Date:</strong> ${new Date().toLocaleDateString()}</p>
                    <p><strong>Receipt ID:</strong> AT-${Date.now()}</p>
                </div>
                
                <p>Your donation will be used to:</p>
                <ul>
                    <li>Support local communities through sustainable tourism initiatives</li>
                    <li>Fund conservation projects protecting African wildlife</li>
                    <li>Develop educational programs about environmental stewardship</li>
                    <li>Create employment opportunities in rural communities</li>
                </ul>
                
                <p>This receipt serves as your official record for tax purposes. Please keep it for your records.</p>
                
                <p>Thank you for making a difference in Africa!</p>
                
                <p>With gratitude,<br>
                <strong>The Afrika Talii Team</strong></p>
            </div>
            <div class="footer">
                <p>© 2024 Afrika Talii. All rights reserved.</p>
                <p>Tax ID: [Tax ID Number] | Registered Charity</p>
            </div>
        </div>
    </body>
    </html>
  `
}
