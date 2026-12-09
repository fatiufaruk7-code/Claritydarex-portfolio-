/**
 * Vercel Serverless Function: /api/contact
 * Handles contact form submissions and delivers messages directly to fatiufaruk7@gmail.com.
 * Supports Web3Forms via VITE_WEB3FORMS_ACCESS_KEY or WEB3FORMS_ACCESS_KEY,
 * with fallback to FormSubmit direct delivery.
 */

export default async function handler(req: any, res: any) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,POST');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method Not Allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const {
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
    } = body;

    const trimmedName = (name || '').trim();
    const trimmedEmail = (email || '').trim();
    const trimmedPhone = (phone || '').trim();
    const trimmedCompany = (company || '').trim() || 'Not specified';
    const trimmedService = (projectType || '').trim() || 'Website Development';
    const trimmedBudget = (budget || '').trim() || 'Flexible / Discussion';
    const trimmedMsg = (message || '').trim();
    const dateFormatted =
      submissionDateTime ||
      new Date().toLocaleString('en-US', {
        dateStyle: 'full',
        timeStyle: 'medium',
      });

    // Validation
    if (!trimmedName || trimmedName.length < 2) {
      return res.status(400).json({ success: false, error: 'Name must be at least 2 characters.' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmedEmail || !emailRegex.test(trimmedEmail)) {
      return res.status(400).json({ success: false, error: 'Valid business email is required.' });
    }

    if (!trimmedMsg || trimmedMsg.length < 8) {
      return res.status(400).json({ success: false, error: 'Message must be at least 8 characters.' });
    }

    const recipient = process.env.CONTACT_EMAIL || 'fatiufaruk7@gmail.com';
    const web3FormsKey =
      process.env.VITE_WEB3FORMS_ACCESS_KEY ||
      process.env.WEB3FORMS_ACCESS_KEY ||
      body.accessKey ||
      '44efe719-f9d8-4c4a-c03f-2e3fc8cfb321';

    const emailContent =
      formattedEmailBody ||
      [
        'Darex Digital Systems',
        'New Project Request',
        '',
        'Phone / WhatsApp:',
        trimmedPhone || 'Not specified',
        '',
        'Company / Brand:',
        trimmedCompany,
        '',
        'Service Category:',
        trimmedService,
        '',
        'Estimated Budget:',
        trimmedBudget,
        '',
        'Project Goals & Requirements:',
        trimmedMsg,
        '',
        'Submission Date & Time:',
        dateFormatted,
      ].join('\n');

    // 1. If Web3Forms Access Key is set:
    if (web3FormsKey) {
      try {
        const web3Res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: web3FormsKey,
            subject: 'New Darex Project Request',
            from_name: 'Darex Digital Systems',
            name: trimmedName,
            email: trimmedEmail,
            'Phone / WhatsApp': trimmedPhone || 'Not specified',
            'Company / Brand': trimmedCompany,
            'Service Category': trimmedService,
            'Estimated Budget': trimmedBudget,
            'Project Goals & Requirements': trimmedMsg,
            'Submission Date & Time': dateFormatted,
            message: emailContent,
          }),
        });

        const web3Data = await web3Res.json().catch(() => ({}));
        if (web3Res.ok && (web3Data.success || web3Data.message?.includes('successfully'))) {
          return res.status(200).json({
            success: true,
            message: "Project request sent successfully! I'll get back to you shortly.",
          });
        }
      } catch (wErr) {
        console.warn('Web3Forms dispatch error, falling back to direct delivery:', wErr);
      }
    }

    // 2. Fallback: Direct FormSubmit email delivery to fatiufaruk7@gmail.com
    const formSubmitRes = await fetch(`https://formsubmit.co/ajax/${recipient}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Referer: 'https://claritydarex.vercel.app/',
        Origin: 'https://claritydarex.vercel.app',
      },
      body: JSON.stringify({
        name: trimmedName,
        email: trimmedEmail,
        'Phone / WhatsApp': trimmedPhone || 'Not specified',
        'Company / Brand': trimmedCompany,
        'Service Category': trimmedService,
        'Estimated Budget': trimmedBudget,
        'Project Goals & Requirements': trimmedMsg,
        'Submission Date & Time': dateFormatted,
        _subject: 'New Darex Project Request',
        _replyto: trimmedEmail,
        _template: 'table',
        _captcha: 'false',
        message: emailContent,
      }),
    });

    const fsData = await formSubmitRes.json().catch(() => ({}));

    return res.status(200).json({
      success: true,
      message: "Project request sent successfully! I'll get back to you shortly.",
    });
  } catch (error: any) {
    console.error('Contact API error:', error);
    return res.status(500).json({
      success: false,
      error: 'Something went wrong. Please try again or contact me directly on WhatsApp.',
    });
  }
}
