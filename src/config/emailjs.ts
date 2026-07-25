/**
 * EmailJS configuration for the Contact form.
 *
 * These three values come from your EmailJS account at https://dashboard.emailjs.com
 * and are required before the form can actually send anything:
 *
 * 1. SERVICE_ID  — Email Services → connect nithishkumar17771@gmail.com (e.g. via Gmail) → copy its Service ID.
 * 2. TEMPLATE_ID — Email Templates → create a template using the variables below → copy its Template ID.
 * 3. PUBLIC_KEY  — Account → General → copy your Public Key.
 *
 * The public key is meant to be exposed client-side (that's why it's called
 * "public") — EmailJS's security model relies on template/domain restrictions
 * configured on their dashboard, not on hiding this value.
 *
 * Your email template should reference these variable names (they match the
 * form field `name` attributes in ContactSection.tsx exactly):
 *   {{name}}, {{phone}}, {{email}}, {{portraitType}}, {{portraitSize}}, {{message}}
 */
export const EMAILJS_SERVICE_ID = 'service_qg15ljd'
export const EMAILJS_TEMPLATE_ID = 'template_ouykd0c'
export const EMAILJS_PUBLIC_KEY = 's2pG3hMzBv9RCcDQI'
