'use server';

import nodemailer from 'nodemailer';

export interface SendContactEmailParams {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
}

export interface SendContactEmailResult {
  success: boolean;
  message?: string;
  simulated?: boolean;
  mailtoUrl?: string;
  error?: string;
}

export async function sendContactEmail({
  firstName,
  lastName,
  email,
  message,
}: SendContactEmailParams): Promise<SendContactEmailResult> {
  try {
    if (!firstName || !email || !message) {
      return {
        success: false,
        error: 'Mohon isi nama depan, email, dan pesan Anda.',
      };
    }

    const fullName = [firstName, lastName].filter(Boolean).join(' ');
    const destinationEmail =
      process.env.CONTACT_EMAIL || 'marketing.ptdolpan@gmail.com';

    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
    const smtpPort = Number(process.env.SMTP_PORT) || 465;

    if (smtpUser && smtpPass) {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      // Format Message-ID yang valid untuk Google
      const timestamp = Date.now();
      const messageId = `<contact-form-${timestamp}@gmail.com>`;

      await transporter.sendMail({
        from: `"Notifikasi Website" <${smtpUser}>`,
        replyTo: `"${fullName}" <${email}>`,
        to: destinationEmail,
        messageId: messageId,
        subject: `Pesan Baru Form Website: ${fullName}`,
        headers: {
          'Auto-Submitted': 'auto-generated',
          'X-Auto-Response-Suppress': 'All',
        },
        text: `Pesan baru dari formulir website:\n\nNama: ${fullName}\nEmail: ${email}\n\nPesan:\n${message}`,
        html: `
          <!DOCTYPE html>
          <html lang="id">
          <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Pemberitahuan Konsultasi Baru</title>
          </head>
          <body style="margin: 0; padding: 0; background-color: #f3f4f6; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased;">
            
            <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="background-color: #f3f4f6; padding: 36px 12px;">
              <tr>
                <td align="center">
                  
                  <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="max-width: 600px; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.02); border: 1px solid #e5e7eb;">
                    
                    <tr>
                      <td style="background: linear-gradient(135deg, #d97706 0%, #b45309 100%); background-color: #d97706; padding: 32px 30px; text-align: left;">
                        <span style="display: inline-block; background-color: rgba(255, 255, 255, 0.2); color: #ffffff; font-size: 11px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; padding: 4px 10px; border-radius: 20px; margin-bottom: 12px;">
                          Pesan Masuk Baru
                        </span>
                        <h1 style="margin: 0; color: #ffffff; font-size: 22px; font-weight: 700; line-height: 1.3;">
                          Formulir Kontak Website
                        </h1>
                        <p style="margin: 6px 0 0 0; color: #fef3c7; font-size: 13px;">
                          PT Dolpan Metal Packing Indonesia
                        </p>
                      </td>
                    </tr>

                    <tr>
                      <td style="padding: 32px 30px;">
                        
                        <p style="margin: 0 0 20px 0; font-size: 14px; color: #4b5563; line-height: 1.5;">
                          Halo Tim, ada pesan baru yang masuk melalui formulir konsultasi website dengan rincian berikut:
                        </p>

                        <!-- Box Detail Pengirim -->
                        <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="background-color: #f9fafb; border-radius: 12px; border: 1px solid #f3f4f6; margin-bottom: 24px;">
                          <tr>
                            <td style="padding: 16px 20px;">
                              
                              <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0">
                                <tr>
                                  <td width="30%" style="padding: 6px 0; font-size: 13px; font-weight: 600; color: #6b7280; vertical-align: top;">
                                    Nama Lengkap
                                  </td>
                                  <td style="padding: 6px 0; font-size: 14px; font-weight: 700; color: #111827;">
                                    ${fullName}
                                  </td>
                                </tr>
                                <tr>
                                  <td width="30%" style="padding: 6px 0; font-size: 13px; font-weight: 600; color: #6b7280; vertical-align: top;">
                                    Alamat Email
                                  </td>
                                  <td style="padding: 6px 0; font-size: 14px; font-weight: 600; color: #2563eb;">
                                    ${email}
                                  </td>
                                </tr>
                              </table>

                            </td>
                          </tr>
                        </table>

                        <div style="margin-bottom: 24px;">
                          <div style="font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; color: #6b7280; margin-bottom: 8px;">
                            Isi Pesan:
                          </div>
                          <div style="background-color: #fffbeb; border-left: 4px solid #d97706; padding: 18px 20px; border-radius: 4px 8px 8px 4px; font-size: 14px; color: #1f2937; line-height: 1.6; white-space: pre-wrap;">${message}</div>
                        </div>

                        <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="border-top: 1px solid #f3f4f6; padding-top: 18px;">
                          <tr>
                            <td>
                              <p style="margin: 0; font-size: 12px; color: #6b7280; line-height: 1.5;">
                                💡 <strong>Tips:</strong> Klik langsung tombol <strong>Balas (Reply)</strong> pada aplikasi email Anda untuk merespons <strong>${fullName}</strong> secara langsung.
                              </p>
                            </td>
                          </tr>
                        </table>

                      </td>
                    </tr>

                    <tr>
                      <td style="background-color: #fafafa; border-top: 1px solid #f3f4f6; padding: 20px 30px; text-align: center;">
                        <p style="margin: 0; font-size: 11px; color: #9ca3af;">
                          Email ini dikirim otomatis oleh sistem formulir website PT. Dolpan Metal Packing Indonesia.
                        </p>
                      </td>
                    </tr>

                  </table>
                  
                </td>
              </tr>
            </table>

          </body>
          </html>
        `,
      });

      return {
        success: true,
        message: 'Pesan Anda berhasil dikirim!',
      };
    }

    const mailtoUrl = `mailto:${destinationEmail}?subject=${encodeURIComponent(
      `Pesan Website: ${fullName}`
    )}&body=${encodeURIComponent(
      `Halo,\n\nNama: ${fullName}\nEmail: ${email}\n\nPesan:\n${message}`
    )}`;

    return {
      success: true,
      simulated: true,
      mailtoUrl,
      message:
        'Pesan berhasil dicatat! (Kredensial SMTP belum diisi di .env.local)',
    };
  } catch (error: any) {
    return {
      success: false,
      error: error?.message || 'Gagal mengirim email.',
    };
  }
}
