import { COMPANY_INFO } from '../data/company';
import type { ContactSubmission } from '../types';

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

const PRIMARY_RECIPIENT_EMAIL = 'fatiufaruk7@gmail.com';

/**
 * Submits a Project Request from the Darex website.
 * Sends the submission directly to fatiufaruk7@gmail.com.
 * Uses Web3Forms via VITE_WEB3FORMS_ACCESS_KEY, with fallback to Vercel /api/contact
 * and direct FormSubmit email delivery.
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
  const timeline = params.timeline?.trim() || 'Standard (3-4 weeks)';
  const message = params.message.trim();

  // Validate required fields
  if (!name || name.length < 2) {
    throw new Error('Please provide your name (at least 2 characters).');
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailPattern.test(email)) {
    throw new Error('Please enter a valid email address.');
  }

  if (!phone || phone.length < 5) {
    throw new Error('Please provide your Phone / WhatsApp number.');
  }

  if (!message || message.length < 8) {
    throw new Error('Please provide your project goals & requirements (at least 8 characters).');
  }

  // Format submission date/time
  const submissionDateTime = new Date().toLocaleString('en-US', {
    dateStyle: 'full',
    timeStyle: 'medium',
  });

  // Structured plain-text email body matching exact user specification
  const formattedEmailBody = [
    'Darex Digital Systems',
    'New Project Request',
    '',
    `Phone / WhatsApp:`,
    phone,
    '',
    `Company / Brand:`,
    company,
    '',
    `Service Category:`,
    projectType,
    '',
    `Estimated Budget:`,
    budget,
    '',
    `Project Goals & Requirements:`,
    message,
    '',
    `Submission Date & Time:`,
    submissionDateTime,
  ].join('\n');

  // Web3Forms Access Key from environment variable
  const web3FormsAccessKey =
    typeof import.meta !== 'undefined' && import.meta.env?.VITE_WEB3FORMS_ACCESS_KEY
      ? String(import.meta.env.VITE_WEB3FORMS_ACCESS_KEY).trim()
      : '';

  // 1. Primary delivery: Web3Forms (if VITE_WEB3FORMS_ACCESS_KEY is configured)
  if (web3FormsAccessKey) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000);

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: web3FormsAccessKey,
          subject: 'New Darex Project Request',
          from_name: 'Darex Digital Systems',
          name,
          email,
          'Phone / WhatsApp': phone,
          'Company / Brand': company,
          'Service Category': projectType,
          'Estimated Budget': budget,
          'Project Goals & Requirements': message,
          'Submission Date & Time': submissionDateTime,
          message: formattedEmailBody,
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      const data = await response.json().catch(() => ({}));
      if (response.ok && (data.success || data.message?.includes('successfully'))) {
        return {
          success: true,
          message: "Project request sent successfully! I'll get back to you shortly.",
        };
      }
    } catch {
      // Fallback to secondary methods below
    }
  }

  // 2. Secondary delivery: /api/contact (Vercel serverless function or dev proxy)
  try {
    const apiController = new AbortController();
    const apiTimeout = setTimeout(() => apiController.abort(), 8000);

    const apiResponse = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name,
        email,
        phone,
        company,
        projectType,
        budget,
        timeline,
        message,
        formattedEmailBody,
        submissionDateTime,
      }),
      signal: apiController.signal,
    }).catch(() => null);

    clearTimeout(apiTimeout);

    if (apiResponse && apiResponse.ok) {
      const resData = await apiResponse.json().catch(() => ({}));
      if (resData.success) {
        return {
          success: true,
          message: "Project request sent successfully! I'll get back to you shortly.",
        };
      }
    }
  } catch {
    // Continue to direct FormSubmit fallback
  }

  // 3. Fallback delivery: FormSubmit AJAX directly targeting fatiufaruk7@gmail.com
  try {
    const fsController = new AbortController();
    const fsTimeout = setTimeout(() => fsController.abort(), 9000);

    const formSubmitRes = await fetch(
      `https://formsubmit.co/ajax/${PRIMARY_RECIPIENT_EMAIL}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          'Phone / WhatsApp': phone,
          'Company / Brand': company,
          'Service Category': projectType,
          'Estimated Budget': budget,
          'Project Goals & Requirements': message,
          'Submission Date & Time': submissionDateTime,
          _subject: 'New Darex Project Request',
          _replyto: email,
          _template: 'table',
          _captcha: 'false',
          message: formattedEmailBody,
        }),
        signal: fsController.signal,
      }
    ).catch(() => null);

    clearTimeout(fsTimeout);

    if (formSubmitRes && formSubmitRes.ok) {
      return {
        success: true,
        message: "Project request sent successfully! I'll get back to you shortly.",
      };
    }
  } catch {
    // Handled below
  }

  // If all delivery options failed or network is down
  throw new Error('Something went wrong. Please try again or contact me directly on WhatsApp.');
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
  const recipient = PRIMARY_RECIPIENT_EMAIL;
  const subject = `New Darex Project Request - ${details?.name || 'New Client'}`;
  const body = details?.name
    ? `Darex Digital Systems\nNew Project Request\n\nPhone / WhatsApp: ${details.phone || 'N/A'}\nCompany / Brand: ${details.company || 'N/A'}\nService Category: ${details.projectType || 'Website Development'}\nEstimated Budget: ${details.budget || 'Flexible'}\n\nProject Goals & Requirements:\n${details.message || ''}`
    : `Hello Faruk,\n\nI would like to discuss a project with Darex.`;

  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
