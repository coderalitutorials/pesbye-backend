







import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import nodemailer from "nodemailer";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://pesbye-frontend.vercel.app",
      "https://pestcontrolmayfair.uk",
      "https://www.pestcontrolmayfair.uk",
    ],
    credentials: true,
  })
);

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Pesbye Services Operational Matrix Backend is active.");
});

// PESBYE PREMIUM BRANDING COLORS
const BRAND_NAME = "Pesbye Services";
const PESBYE_NAVY = "#0A2240";   // Primary Brand Navy
const PESBYE_GOLD = "#C5A86B";   // Premium Gold Accent
const PESBYE_BG = "#F8F4E8";     // Light background for email aesthetics
const PESBYE_TEXT = "#0A2240";   // Deep Navy Text

// 1. MAIN CONTACT FORM LEADS
app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, phone, postcode, service, message } = req.body;

    if (!name || !phone || !postcode || !message || !email) {
      return res.status(400).json({ success: false, message: "Missing required fields." });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"${BRAND_NAME}" <${process.env.EMAIL_USER}>`,
      to: process.env.RECEIVER_EMAIL,
      replyTo: email,
      subject: `[New Lead] Service Request: ${service || "General Inquiry"}`,
      html: `
        <body style="font-family: sans-serif; background-color: #f4f4f4; padding: 20px;">
          <div style="max-width: 600px; margin: auto; background: #ffffff; border-top: 5px solid ${PESBYE_NAVY}; padding: 30px; border-radius: 8px;">
            <h2 style="color: ${PESBYE_NAVY}; border-bottom: 1px solid ${PESBYE_GOLD}; padding-bottom: 10px;">New Service Request</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
            <p><strong>Phone:</strong> ${phone}</p>
            <p><strong>Postcode:</strong> ${postcode}</p>
            <p><strong>Service:</strong> ${service}</p>
            <div style="background: #f9f9f9; padding: 15px; border-left: 4px solid ${PESBYE_GOLD}; margin-top: 20px;">
              <strong>Message:</strong><br/>${message}
            </div>
            <p style="margin-top: 30px; font-size: 12px; color: #888;">Powered by Pesbye Operational System.</p>
          </div>
        </body>
      `,
    });

    res.status(200).json({ success: true, message: "Lead logged successfully." });
  } catch (error) {
    console.error("Transmission Error:", error);
    res.status(500).json({ success: false, message: "Transmission failure." });
  }
});

// 2. CALLBACK ROUTE
// Updated CALLBACK ROUTE with Premium Pesbye Matrix Design
app.post("/api/callback", async (req, res) => {
  try {
    const { name, postcode, phone } = req.body;

    if (!name || !postcode || !phone) {
      return res.status(400).json({ success: false, message: "Missing data." });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"${BRAND_NAME} System" <${process.env.EMAIL_USER}>`,
      to: process.env.RECEIVER_EMAIL,
      subject: `[📞 PESBYE RAPID DEPLOY] Call Back Request: ${name}`,
      html: `
        <!DOCTYPE html>
        <html>
        <body style="margin:0; padding:40px 10px; background-color:#f8f9fa; font-family: sans-serif;">
          <div style="max-width:540px; margin:0 auto; background-color:#ffffff; border-radius:16px; overflow:hidden; border:1px solid #e2e8f0; box-shadow: 0 10px 25px rgba(10,34,64,0.1);">
            
            <div style="background-color:${PESBYE_NAVY}; padding:30px 24px; text-align:center;">
              <h1 style="margin:0; font-size:20px; color:#ffffff; text-transform:uppercase; letter-spacing:0.1em;">
                RAPID RESPONSE<br/>
                <span style="color:${PESBYE_GOLD};">CALLBACK INITIALIZED</span>
              </h1>
            </div>

            <div style="padding:30px 25px;">
              <p style="color:#64748b; font-size:13px; margin-bottom:25px;">
                A priority request has been received for immediate voice contact.
              </p>

              ${[
                ["CLIENT IDENTITY", name],
                ["TARGET ZONE", postcode],
                ["TELEPHONY LINK", `<a href="tel:${phone}" style="color:${PESBYE_NAVY}; font-weight:bold; text-decoration:none;">${phone}</a>`],
              ].map(([label, value]) => `
                <div style="background-color:#f8fafc; padding:12px 16px; margin-bottom:10px; border-radius:8px; border-left:4px solid ${PESBYE_GOLD};">
                  <table style="width:100%;">
                    <tr>
                      <td style="color:#94a3b8; font-size:10px; font-weight:bold; text-transform:uppercase;">${label}</td>
                      <td style="color:${PESBYE_NAVY}; font-size:13px; font-weight:700; text-align:right;">${value}</td>
                    </tr>
                  </table>
                </div>
              `).join("")}

              <p style="margin-top:25px; text-align:center; font-size:11px; color:#94a3b8;">
                Pesbye Operational Matrix // Status: Pending Dispatch
              </p>
            </div>

            <div style="padding:15px; background-color:#f1f5f9; text-align:center; font-size:10px; color:#64748b;">
              AUTOMATED SECURE ROUTING // ${BRAND_NAME}
            </div>
          </div>
        </body>
        </html>
      `,
    });

    res.status(200).json({ success: true, message: "Callback request sent." });
  } catch (error) {
    res.status(500).json({ success: false, message: "Callback failed." });
  }
});

const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Pesbye Server running on port ${PORT}`));


export default app;