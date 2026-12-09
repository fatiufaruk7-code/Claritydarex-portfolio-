import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowUpRight,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/company';
import { SERVICES_DATA } from '../data/services';
import {
  submitContactInquiry,
  buildWhatsAppInquiryUrl,
} from '../services/contactService';
import { useSiteSettings } from '../context/SiteSettingsContext';

interface ContactSectionProps {
  selectedProjectType?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ selectedProjectType }) => {
  const { settings } = useSiteSettings();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    projectType: selectedProjectType || 'Website Development',
    budget: 'Flexible / Discussion',
    timeline: 'Standard (3-4 weeks)',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const availableServices = [
    ...SERVICES_DATA.map((s) => s.title),
    'Other Custom Inquiry',
  ];

  React.useEffect(() => {
    if (selectedProjectType) {
      setFormData((prev) => ({
        ...prev,
        projectType: availableServices.includes(selectedProjectType)
          ? selectedProjectType
          : 'Other Custom Inquiry',
      }));
    }
  }, [selectedProjectType]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    if (errorMessage) setErrorMessage(null);
    if (successMessage) setSuccessMessage(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMessage(null);
    setErrorMessage(null);

    const trimmedName = formData.name.trim();
    if (!trimmedName || trimmedName.length < 2) {
      setErrorMessage('Please provide your name (at least 2 characters).');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const trimmedEmail = formData.email.trim();
    if (!trimmedEmail || !emailPattern.test(trimmedEmail)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    const trimmedPhone = formData.phone.trim();
    if (!trimmedPhone || trimmedPhone.length < 5) {
      setErrorMessage('Please provide your Phone / WhatsApp number.');
      return;
    }

    const trimmedMsg = formData.message.trim();
    if (!trimmedMsg || trimmedMsg.length < 8) {
      setErrorMessage('Please provide your project goals & requirements (at least 8 characters).');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await submitContactInquiry({
        name: trimmedName,
        email: trimmedEmail,
        phone: trimmedPhone,
        company: formData.company.trim(),
        projectType: formData.projectType,
        budget: formData.budget,
        timeline: formData.timeline,
        message: trimmedMsg,
      });

      if (response.success) {
        setSuccessMessage("Project request sent successfully! I'll get back to you shortly.");
        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          projectType: 'Website Development',
          budget: 'Flexible / Discussion',
          timeline: 'Standard (3-4 weeks)',
          message: '',
        });
      } else {
        setErrorMessage('Something went wrong. Please try again or contact me directly on WhatsApp.');
      }
    } catch (err: unknown) {
      const msg =
        err instanceof Error && err.message
          ? err.message
          : 'Something went wrong. Please try again or contact me directly on WhatsApp.';
      setErrorMessage(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const emailAddress = settings.contact?.email || COMPANY_INFO.email;
  const phoneDisplay = settings.contact?.phone || COMPANY_INFO.phoneFormatted;
  const phoneHref = settings.contact?.phone || COMPANY_INFO.phone;
  const instagramLink =
    settings.socialMedia?.instagram?.trim() ||
    COMPANY_INFO.socialLinks.instagram ||
    'https://www.instagram.com/farukfatiu?stkn=OW03andjamthMDd5';
  const whatsappDirectUrl = buildWhatsAppInquiryUrl();

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 bg-[#080909] border-b border-[#292E2C]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.35 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start"
        >
          {/* Left Column: Direct Contact Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <div className="text-xs font-mono uppercase tracking-[0.14em] text-[#C8FF35]">
                04 &middot; Contact
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#F5F5F5] tracking-[-0.02em]">
                Get in touch
              </h2>
              <p className="text-sm sm:text-base text-[#A1A8A5] leading-relaxed">
                Have a website idea, a freelance project, or an opportunity to collaborate? Send a message below or reach out directly through any of these channels.
              </p>
            </div>

            {/* Clean Hairline Contact Directory */}
            <dl className="divide-y divide-[#292E2C] border-t border-b border-[#292E2C]">
              <div className="py-4 flex items-baseline justify-between gap-4">
                <dt className="text-xs font-mono uppercase tracking-wider text-[#A1A8A5] shrink-0">
                  Email
                </dt>
                <dd className="text-right min-w-0">
                  <a
                    href={`mailto:${emailAddress}`}
                    className="text-sm font-medium text-[#F5F5F5] hover:text-[#C8FF35] transition-colors truncate block"
                  >
                    {emailAddress}
                  </a>
                </dd>
              </div>

              <div className="py-4 flex items-baseline justify-between gap-4">
                <dt className="text-xs font-mono uppercase tracking-wider text-[#A1A8A5] shrink-0">
                  WhatsApp
                </dt>
                <dd className="text-right">
                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-mono font-medium text-[#F5F5F5] hover:text-[#C8FF35] transition-colors tabular-nums"
                  >
                    <span>{phoneDisplay}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#A1A8A5]" />
                  </a>
                </dd>
              </div>

              <div className="py-4 flex items-baseline justify-between gap-4">
                <dt className="text-xs font-mono uppercase tracking-wider text-[#A1A8A5] shrink-0">
                  Phone
                </dt>
                <dd className="text-right">
                  <a
                    href={`tel:${phoneHref}`}
                    className="text-sm font-mono font-medium text-[#F5F5F5] hover:text-[#C8FF35] transition-colors tabular-nums"
                  >
                    {phoneDisplay}
                  </a>
                </dd>
              </div>

              <div className="py-4 flex items-baseline justify-between gap-4">
                <dt className="text-xs font-mono uppercase tracking-wider text-[#A1A8A5] shrink-0">
                  Instagram
                </dt>
                <dd className="text-right">
                  <a
                    href={instagramLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-[#C8FF35] hover:underline"
                  >
                    <span>@farukfatiu</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </dd>
              </div>

              <div className="py-4 flex items-baseline justify-between gap-4">
                <dt className="text-xs font-mono uppercase tracking-wider text-[#A1A8A5] shrink-0">
                  Location
                </dt>
                <dd className="text-sm text-[#F5F5F5] text-right">
                  {settings.general?.location || 'Lagos, Nigeria'}
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[#A1A8A5]">
              {settings.socialMedia?.github?.trim() && (
                <a
                  href={settings.socialMedia.github.trim()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#C8FF35] transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
              {settings.socialMedia?.twitter?.trim() && (
                <a
                  href={settings.socialMedia.twitter.trim()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#C8FF35] transition-colors"
                >
                  <span>X / Twitter</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
              <a
                href={COMPANY_INFO.officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono hover:text-[#C8FF35] transition-colors"
              >
                <span>claritydarex.vercel.app</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Web3Forms Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#111313] border border-[#292E2C] rounded-lg p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-5" id="darex-contact-form">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#292E2C]">
                  <div>
                    <h3 className="text-base font-semibold text-[#F5F5F5]">
                      Send a Project Request
                    </h3>
                    <p className="text-xs text-[#A1A8A5] mt-0.5">
                      Submissions go directly to my inbox.
                    </p>
                  </div>
                  <span className="text-xs font-mono text-[#C8FF35]">* Required</span>
                </div>

                {successMessage && (
                  <div
                    role="status"
                    className="p-4 rounded-md bg-[#171A1A] border border-[#C8FF35]/60 flex items-start gap-3 text-sm"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#C8FF35] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-[#C8FF35]">Message Sent</div>
                      <p className="text-xs text-[#F5F5F5] mt-0.5">{successMessage}</p>
                    </div>
                  </div>
                )}

                {errorMessage && (
                  <div
                    role="alert"
                    className="p-4 rounded-md bg-rose-950/40 border border-rose-500/60 flex items-start gap-3 text-sm"
                  >
                    <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-[#F5F5F5]">Unable to send</div>
                      <p className="text-xs text-rose-200 mt-0.5">{errorMessage}</p>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#F5F5F5] mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Adeyemi Adeleke"
                      className="w-full px-3.5 py-2.5 rounded-md bg-[#080909] border border-[#292E2C] text-[#F5F5F5] placeholder-[#A1A8A5]/50 focus:outline-none focus:border-[#C8FF35] text-sm transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#F5F5F5] mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. name@example.com"
                      className="w-full px-3.5 py-2.5 rounded-md bg-[#080909] border border-[#292E2C] text-[#F5F5F5] placeholder-[#A1A8A5]/50 focus:outline-none focus:border-[#C8FF35] text-sm transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-medium text-[#F5F5F5] mb-1.5"
                    >
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      id="contact-phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +234 813 794 1486"
                      className="w-full px-3.5 py-2.5 rounded-md bg-[#080909] border border-[#292E2C] text-[#F5F5F5] placeholder-[#A1A8A5]/50 focus:outline-none focus:border-[#C8FF35] text-sm font-mono transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-xs font-medium text-[#F5F5F5] mb-1.5"
                    >
                      Company or Brand Name
                    </label>
                    <input
                      type="text"
                      id="contact-company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Optional"
                      className="w-full px-3.5 py-2.5 rounded-md bg-[#080909] border border-[#292E2C] text-[#F5F5F5] placeholder-[#A1A8A5]/50 focus:outline-none focus:border-[#C8FF35] text-sm transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-project-type"
                      className="block text-xs font-medium text-[#F5F5F5] mb-1.5"
                    >
                      Service Category *
                    </label>
                    <select
                      id="contact-project-type"
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-md bg-[#080909] border border-[#292E2C] text-[#F5F5F5] focus:outline-none focus:border-[#C8FF35] text-sm transition-colors cursor-pointer"
                    >
                      {availableServices.map((serviceName) => (
                        <option key={serviceName} value={serviceName}>
                          {serviceName}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-budget"
                      className="block text-xs font-medium text-[#F5F5F5] mb-1.5"
                    >
                      Estimated Budget Range
                    </label>
                    <select
                      id="contact-budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-md bg-[#080909] border border-[#292E2C] text-[#F5F5F5] focus:outline-none focus:border-[#C8FF35] text-sm transition-colors cursor-pointer"
                    >
                      <option value="Flexible / Discussion">Flexible / Open for discussion</option>
                      <option value="₦350,000 – ₦800,000 ($250 – $600)">₦350,000 – ₦800,000 ($250 – $600)</option>
                      <option value="₦800,000 – ₦2,500,000 ($600 – $1,800)">₦800,000 – ₦2,500,000 ($600 – $1,800)</option>
                      <option value="₦2,500,000 – ₦6,000,000 ($1,800 – $4,500)">₦2,500,000 – ₦6,000,000 ($1,800 – $4,500)</option>
                      <option value="₦6,000,000+ ($4,500+ Enterprise)">₦6,000,000+ ($4,500+ Enterprise Tier)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#F5F5F5] mb-1.5"
                  >
                    Project Goals &amp; Requirements *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Briefly describe what you are looking to build, timeline, or any references..."
                    className="w-full px-3.5 py-2.5 rounded-md bg-[#080909] border border-[#292E2C] text-[#F5F5F5] placeholder-[#A1A8A5]/50 focus:outline-none focus:border-[#C8FF35] text-sm transition-colors leading-relaxed"
                  />
                </div>

                <div className="space-y-3 pt-1">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    id="contact-submit-btn"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md text-sm font-semibold text-[#080909] bg-[#C8FF35] hover:bg-[#d6ff66] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF35] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111313]"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending Request...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Project Request</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <div className="text-center text-xs text-[#A1A8A5]">
                    Or connect instantly via WhatsApp:{' '}
                    <a
                      href={whatsappDirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#C8FF35] hover:underline font-medium inline-flex items-center gap-1"
                    >
                      <span>+234 813 794 1486</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
