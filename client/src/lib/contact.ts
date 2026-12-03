import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be under 100 characters"),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address"),
  subject: z
    .string()
    .trim()
    .min(3, "Subject must be at least 3 characters")
    .max(150, "Subject must be under 150 characters"),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(2000, "Message must be under 2000 characters"),
});

export type ContactFormData = z.infer<typeof contactSchema>;

const PLACEHOLDER_VALUES = new Set([
  "your-formspree-endpoint",
  "your-formspree-id",
  "https://formspree.io/f/your-form-id",
]);

export function getFormspreeEndpoint(): string | null {
  const explicitEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim();
  if (explicitEndpoint && !PLACEHOLDER_VALUES.has(explicitEndpoint)) {
    return explicitEndpoint;
  }

  const formId = import.meta.env.VITE_FORMSPREE_FORM_ID?.trim();
  if (formId && !PLACEHOLDER_VALUES.has(formId)) {
    return `https://formspree.io/f/${formId}`;
  }

  return null;
}

export function isContactConfigured(): boolean {
  return Boolean(getFormspreeEndpoint());
}

export async function sendContactMail(data: ContactFormData): Promise<void> {
  const endpoint = getFormspreeEndpoint();
  if (!endpoint) {
    throw new Error(
      "Mail delivery is not configured yet. Set VITE_FORMSPREE_ENDPOINT in your .env file."
    );
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      name: data.name,
      email: data.email,
      subject: data.subject,
      message: data.message,
      _replyto: data.email,
      _subject: `[Club 404 AU] ${data.subject}`,
    }),
  });

  if (!response.ok) {
    let errorMessage = "Failed to send message. Please try again later.";
    try {
      const body = await response.json();
      if (Array.isArray(body?.errors) && body.errors.length > 0) {
        errorMessage = body.errors
          .map((e: { message?: string }) => e.message)
          .filter(Boolean)
          .join(", ");
      } else if (typeof body?.error === "string" && body.error) {
        errorMessage = body.error;
      }
    } catch {
      // Keep default message when response body is not JSON
    }
    throw new Error(errorMessage);
  }
}
