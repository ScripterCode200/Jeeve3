import { EmailTemplate } from '@/Templates/EmailOtpVerification';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req) {
  try {
    const { firstName, code, email } = await req.json();
    if (!firstName || !code || !email) {
      return Response.json({ error: 'Missing required fields' }, { status: 400 });
    }
    console.log("Sending OTP to:", email, "Code:", code);
    const { data, error } = await resend.emails.send({
      from: 'Acme <onboarding@resend.dev>',
      to: [email],
      subject: 'Jeeva OTP Verification',
      react: EmailTemplate({ firstName, code }),
    });

    if (error) {    
      return Response.json({ error }, { status: 500 });
    }

    return Response.json(data);
  } catch (error) {
    return Response.json({ error }, { status: 500 });
  }
}