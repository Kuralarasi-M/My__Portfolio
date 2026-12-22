import emailjs from "@emailjs/browser";

export interface ContactEmailPayload {
  from_name: string;
  from_email: string;
  subject: string;
  message: string;
}

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined;

export async function sendContactEmail(payload: ContactEmailPayload): Promise<void> {
  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
    throw new Error(
      "Email service is not configured yet. Please set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY."
    );
  }

  await emailjs.send(
    SERVICE_ID,
    TEMPLATE_ID,
    {
      from_name: payload.from_name.trim(),
      from_email: payload.from_email.trim(),
      reply_to: payload.from_email.trim(),
      subject: payload.subject.trim(),
      message: payload.message.trim(),
    },
    { publicKey: PUBLIC_KEY }
  );
}
