import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, company, message } = body as {
      name?: string;
      email?: string;
      phone?: string;
      company?: string;
      message?: string;
    };

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: 'Name, email, and message are required.' },
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.SMTP_PORT || '587', 10),
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER || 'pandeyhritik897w@gmail.com',
        pass: process.env.SMTP_PASS ? process.env.SMTP_PASS.trim() : '',
      },
    });

    const mailOptions = {
      from: `"${name}" <${process.env.SMTP_USER || 'pandeyhritik897w@gmail.com'}>`,
      to: 'pandeyhritik897w@gmail.com',
      replyTo: email,
      subject: `New Message from ${name} via Profuture Technologies`,
      text: `
You have received a new contact message from Profuture Technologies:

Name: ${name}
Email: ${email}
Phone: ${phone || 'N/A'}
Company: ${company || 'N/A'}

Message:
${message}
      `,
      html: `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #334155; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05);">
          <div style="background: linear-gradient(135deg, #0f2d59, #ffb700); padding: 24px; text-align: center; color: white;">
            <h2 style="margin: 0; font-size: 22px; font-weight: 800; letter-spacing: 0.5px;">New Lead / Contact Inquiry</h2>
            <p style="margin: 6px 0 0 0; opacity: 0.9; font-size: 13px; font-weight: 500;">Submitted via website contact form</p>
          </div>
          <div style="padding: 28px; background-color: #ffffff;">
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
              <tr>
                <td style="padding: 10px 0; font-weight: 700; width: 130px; border-bottom: 1px solid #f1f5f9; color: #64748b; font-size: 13px; text-transform: uppercase;">Name</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #0f172a; font-weight: 600; font-size: 14px;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: 700; border-bottom: 1px solid #f1f5f9; color: #64748b; font-size: 13px; text-transform: uppercase;">Email</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; font-size: 14px;"><a href="mailto:${email}" style="color: #0f2d59; text-decoration: none; font-weight: 600;">${email}</a></td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: 700; border-bottom: 1px solid #f1f5f9; color: #64748b; font-size: 13px; text-transform: uppercase;">Phone</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #334155; font-size: 14px;">${phone || 'N/A'}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: 700; border-bottom: 1px solid #f1f5f9; color: #64748b; font-size: 13px; text-transform: uppercase;">Company</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #334155; font-size: 14px;">${company || 'N/A'}</td>
              </tr>
            </table>
            <div>
              <h4 style="margin: 0 0 10px 0; color: #475569; font-size: 13px; font-weight: 700; text-transform: uppercase;">Message Details</h4>
              <div style="background-color: #f8fafc; padding: 18px; border-radius: 10px; border-left: 4px solid #ffb700; color: #1e293b; font-size: 14px; line-height: 1.6; white-space: pre-wrap; font-style: italic;">${message}</div>
            </div>
          </div>
          <div style="background-color: #f8fafc; padding: 16px; text-align: center; font-size: 11px; color: #94a3b8; border-top: 1px solid #f1f5f9; font-weight: 500;">
            Profuture Technologies &bull; Automated Portal Notification
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    return NextResponse.json({ success: true, message: 'Message sent successfully!' });
  } catch (error) {
    console.error('Mail delivery error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to send message. Please try again later.' },
      { status: 500 }
    );
  }
}
