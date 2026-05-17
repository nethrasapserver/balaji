import { NextResponse } from 'next/server';

import { contactSchema } from '@/lib/schemas/contact';

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, errors: ['Invalid JSON body'] }, { status: 400 });
  }

  const result = contactSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json(
      { ok: false, errors: result.error.flatten().fieldErrors },
      { status: 422 },
    );
  }

  const { name, email, companyName, message } = result.data;

  if (process.env.RESEND_API_KEY) {
    // Production path: send via Resend (install `resend` package and uncomment)
    // const { Resend } = await import('resend');
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.emails.send({
    //   from: 'noreply@balaji-co.com',
    //   to: 'hello@balaji-co.com',
    //   subject: `Contact form from ${name} (${companyName})`,
    //   text: `Name: ${name}\nEmail: ${email}\nCompany: ${companyName}\n\n${message}`,
    // });
    console.log('[contact] RESEND_API_KEY set — wire Resend import to send email');
  }

  // Always log for observability (dev + prod)
  console.log('[contact] Submission received:', {
    name,
    email,
    companyName,
    message,
  });

  return NextResponse.json({ ok: true });
}
