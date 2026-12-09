import { COMPANY_INFO } from '../data/company';

export interface SubmitInquiryParams {
  name: string;
  email: string;
  phone: string;
  company?: string;
  projectType: string;
  budget?: string;
  timeline?: string;
  message: string;
}

export interface SubmissionResponse {
  success: boolean;
  message: string;
}

/**
 * Official Web3Forms Access Key for Darex Portfolio
 */
export const DEFAULT_WEB3FORMS_ACCESS_KEY = '44efe719-f9d8-4c4a-c03f-2e3fc8cfb321';

/**
 * Submits contact form data to Web3Forms (https://api.web3forms.com/submit).
 * Uses the official Web3Forms integration method for React/Vite.
 */
export async function submitContactInquiry(
  params: SubmitInquiryParams
): Promise<SubmissionResponse> {
  const name = params.name.trim();
  const email = params.email.trim();
  const phone = params.phone.trim();
  const company = params.company?.trim() || 'Not specified';
  const projectType = params.projectType.trim() || 'Website Development';
  const budget = params.budget?.trim() || 'Flexible / Discussion';
  const message = params.message.trim();

  // 1. Client-side field validations
  if (!name || name.length < 2) {
    throw new Error('Please enter your full name (at least 2 characters).');
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailPattern.test(email)) {
    throw new Error('Please enter a valid email address.');
  }

  if (!phone || phone.length < 5) {
    throw new Error('Please provide your Phone / WhatsApp number.');
  }

  if (!message || message.length < 8) {
    throw new Error('Please describe your project goals & requirements (at least 8 characters).');
  }

  // Submission timestamp
  const submissionDateTime = new Date().toLocaleString('en-US', {
    dateStyle: 'full',
    timeStyle: 'medium',
  });

  // Structured message body presented clearly in the recipient's email
  const formattedEmailBody = [
    'Darex Digital Systems — New Project Request',
    '==========================================',
    '',
    `Client Name: ${name}`,
    `Email: ${email}`,
    `Phone / WhatsApp: ${phone}`,
    `Company / Brand: ${company}`,
    `Service Category: ${projectType}`,
    `Estimated Budget: ${budget}`,
    '',
    'Project Goals & Requirements:',
    message,
    '',
    `Submission Date & Time: ${submissionDateTime}`,
  ].join('\n');

  // Retrieve access key: checks Vite env first, falls back to the provided Web3Forms key
  const accessKey =
    (typeof import.meta !== 'undefined' && import.meta.env?.VITE_WEB3FORMS_ACCESS_KEY
      ? String(import.meta.env.VITE_WEB3FORMS_ACCESS_KEY).trim()
      : '') || DEFAULT_WEB3FORMS_ACCESS_KEY;

  if (!accessKey) {
    throw new Error('Web3Forms access key is missing. Please configure VITE_WEB3FORMS_ACCESS_KEY.');
  }

  // Official Web3Forms API payload
  const payload = {
    access_key: accessKey,
    name,
    email,
    subject: `New Darex Project Request - ${name}`,
    from_name: 'Darex Portfolio',
    phone,
    company,
    service_category: projectType,
    estimated_budget: budget,
    project_goals: message,
    submission_time: submissionDateTime,
    message: formattedEmailBody,
  };

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);

    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    const data = await response.json().catch(() => ({}));

    // Web3Forms returns { success: true, message: "..." } on successful dispatch
    if (response.ok && (data.success || data.message?.toLowerCase().includes('success'))) {
      return {
        success: true,
        message: "Project request sent successfully! I'll get back to you shortly.",
      };
    }

    // Web3Forms error message (e.g., domain verification, rate limiting, or key issues)
    const serverMessage = data.message || `Submission failed with status code ${response.status}.`;
    throw new Error(serverMessage);
  } catch (err: unknown) {
    if (err instanceof Error) {
      if (err.name === 'AbortError') {
        throw new Error('The request timed out. Please check your internet connection and try again.');
      }
      throw err;
    }
    throw new Error('An unexpected network error occurred while submitting. Please try again.');
  }
}

/**
 * Builds pre-filled WhatsApp direct chat link with inquiry details
 */
export function buildWhatsAppInquiryUrl(details?: {
  name?: string;
  projectType?: string;
  message?: string;
}): string {
  const phone = COMPANY_INFO.socialLinks.whatsapp.replace(/[^0-9]/g, '') || '2348137941486';
  const text = details?.name
    ? `Hello Faruk, my name is ${details.name}. I am inquiring about ${details.projectType || 'a project'} on Darex:\n\n"${details.message || ''}"`
    : `Hello Faruk, I am visiting Darex and would like to discuss a new digital project.`;

  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

/**
 * Builds pre-filled mailto direct link with inquiry details
 */
export function buildMailtoInquiryUrl(details?: {
  name?: string;
  projectType?: string;
  email?: string;
  message?: string;
  company?: string;
  phone?: string;
  budget?: string;
}): string {
  const recipient = COMPANY_INFO.email || 'fatiufaruk7@gmail.com';
  const subject = `New Darex Project Request - ${details?.name || 'New Client'}`;
  const body = details?.name
    ? `Darex Digital Systems\nNew Project Request\n\nPhone / WhatsApp: ${details.phone || 'N/A'}\nCompany / Brand: ${details.company || 'N/A'}\nService Category: ${details.projectType || 'Website Development'}\nEstimated Budget: ${details.budget || 'Flexible'}\n\nProject Goals & Requirements:\n${details.message || ''}`
    : `Hello Faruk,\n\nI would like to discuss a project with Darex.`;

  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
