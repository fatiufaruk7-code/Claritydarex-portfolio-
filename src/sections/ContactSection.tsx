import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Github,
  Twitter,
  Instagram,
  MessageCircle,
  Globe,
  Clock,
  MessageSquare,
  ExternalLink,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/company';
import { SERVICES_DATA } from '../data/services';
import {
  submitContactInquiry,
  buildWhatsAppInquiryUrl,
} from '../services/contactService';
import { ClassicIcon } from '../components/ClassicIcon';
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

  // Update selectedProjectType if parent changes it
  React.useEffect(() => {
    if (selectedProjectType) {
      setFormData((prev) => ({ ...prev, projectType: selectedProjectType }));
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

    // 1. Validate all required fields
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

    // 2. Disable button temporarily & 3. Show loading state
    setIsSubmitting(true);

    try {
      // 4. Send the form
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
        // 5. Show clean success message
        setSuccessMessage("Project request sent successfully! I'll get back to you shortly.");
        // 6. Clear the form after successful submission
        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          projectType: selectedProjectType || 'Website Development',
          budget: 'Flexible / Discussion',
          timeline: 'Standard (3-4 weeks)',
          message: '',
        });
      } else {
        // 7. Show failure message
        setErrorMessage('Something went wrong. Please try again or contact me directly on WhatsApp.');
      }
    } catch (err: unknown) {
      // 7. Show useful error message and allow retry
      const msg =
        err instanceof Error && err.message
          ? err.message
          : 'Something went wrong. Please try again or contact me directly on WhatsApp.';
      setErrorMessage(msg);
    } finally {
      // 8. Re-enable button after request finishes
      setIsSubmitting(false);
    }
  };

  const instagramLink =
    settings.socialMedia?.instagram?.trim() ||
    'https://www.instagram.com/farukfatiu?stkn=OW03andjamthMDd5';

  const whatsappDirectUrl = buildWhatsAppInquiryUrl();

  return (
    <section id="contact" className="py-24 bg-[#111313] border-t border-[#292E2C] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.35 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div className="max-w-2xl">
            <div className="text-xs font-mono uppercase tracking-wider text-[#C8FF35] font-semibold mb-3">
              Project Initiation &amp; Consultation
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight text-balance">
              Start Your Next Digital Initiative with Darex.
            </h2>
            <p className="mt-4 text-[#A1A8A5] text-base sm:text-lg leading-relaxed">
              Tell us about your organization and project vision. Our team responds promptly with technical feasibility, architecture recommendations, and exact cost projections.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold bg-[#171A1A] hover:bg-[#202424] text-white border border-[#292E2C] hover:border-[#C8FF35]/60 transition-colors whitespace-nowrap"
            >
              <MessageSquare className="w-4 h-4 text-[#C8FF35]" />
              <span>Chat via WhatsApp</span>
            </a>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          
          {/* Left Column: Direct Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.35, delay: 0.05 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="space-y-3">
              <h3 className="text-xl font-bold text-white tracking-tight">
                Direct Communication Channels
              </h3>
              <p className="text-sm text-[#A1A8A5] leading-relaxed">
                Whether you need a custom web application, enterprise corporate redesign, or high-conversion commerce infrastructure, we are available for immediate consultation.
              </p>
            </div>

            {/* Information Cards */}
            <div className="space-y-3.5">
              {/* Email Card */}
              <div className="group p-5 rounded-xl bg-[#171A1A] border border-[#292E2C] hover:border-[#C8FF35]/50 transition-colors">
                <div className="flex items-start gap-4">
                  <ClassicIcon icon={Mail} size="md" variant="sapphire" strokeWidth={1.5} />
                  <div className="flex-1 min-w-0">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#A1A8A5] font-semibold">
                      Executive Inbox
                    </div>
                    <a
                      href={`mailto:${settings.contact?.email || COMPANY_INFO.email}`}
                      className="text-sm sm:text-base font-semibold text-white group-hover:text-[#C8FF35] transition-colors mt-0.5 block truncate"
                    >
                      {settings.contact?.email || COMPANY_INFO.email}
                    </a>
                    <div className="text-xs text-[#A1A8A5] mt-1">
                      Monitored 7 days a week
                    </div>
                  </div>
                </div>
              </div>

              {/* Phone / WhatsApp Card */}
              <div className="group p-5 rounded-xl bg-[#171A1A] border border-[#292E2C] hover:border-[#C8FF35]/50 transition-colors">
                <div className="flex items-start gap-4">
                  <ClassicIcon icon={Phone} size="md" variant="platinum" strokeWidth={1.5} />
                  <div className="flex-1 min-w-0">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#A1A8A5] font-semibold">
                      Direct Telephone &amp; WhatsApp
                    </div>
                    <a
                      href={`tel:${settings.contact?.phone || COMPANY_INFO.phone}`}
                      className="text-sm sm:text-base font-semibold text-white group-hover:text-[#C8FF35] transition-colors font-mono mt-0.5 block tabular-nums"
                    >
                      {settings.contact?.phone || COMPANY_INFO.phoneFormatted}
                    </a>
                    <div className="mt-2 flex items-center gap-3">
                      <a
                        href={whatsappDirectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-[#C8FF35] hover:underline font-medium transition-colors"
                      >
                        <span>WhatsApp Quick Chat</span>
                        <ExternalLink className="w-3 h-3" strokeWidth={1.6} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Location Card */}
              <div className="group p-5 rounded-xl bg-[#171A1A] border border-[#292E2C] hover:border-[#C8FF35]/50 transition-colors">
                <div className="flex items-start gap-4">
                  <ClassicIcon icon={MapPin} size="md" variant="emerald" strokeWidth={1.5} />
                  <div>
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#A1A8A5] font-semibold">
                      Location &amp; Availability
                    </div>
                    <div className="text-sm sm:text-base font-semibold text-white mt-0.5">
                      {settings.general?.location || COMPANY_INFO.location}
                    </div>
                    <div className="text-xs text-[#A1A8A5] mt-1">
                      {settings.general?.businessHours ? (
                        <span className="flex items-center gap-1 text-[#A1A8A5] mt-0.5">
                          <Clock className="w-3 h-3 text-[#C8FF35]" />
                          <span>{settings.general.businessHours}</span>
                        </span>
                      ) : (
                        'Based in Lagos, Nigeria. Available for local and remote projects worldwide.'
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Official Darex Website Card */}
              <div className="group p-5 rounded-xl bg-[#171A1A] border border-[#292E2C] hover:border-[#C8FF35]/50 transition-colors">
                <div className="flex items-start gap-4">
                  <ClassicIcon icon={Globe} size="md" variant="sapphire" strokeWidth={1.5} />
                  <div className="flex-1 min-w-0">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#A1A8A5] font-semibold">
                      Official Web Platform
                    </div>
                    <a
                      href={COMPANY_INFO.officialWebsite}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold text-white group-hover:text-[#C8FF35] transition-colors mt-0.5"
                    >
                      <span>Visit Darex</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-80" strokeWidth={1.6} />
                    </a>
                    <div className="text-xs text-[#A1A8A5] mt-1">
                      claritydarex.vercel.app &mdash; Live corporate deployment and portfolio
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Response Guarantee */}
            <div className="p-4 rounded-xl bg-[#202424] border border-[#292E2C] text-xs text-[#A1A8A5] space-y-1.5">
              <div className="font-semibold text-white">
                Direct Response Standard
              </div>
              <p className="leading-relaxed">
                Inquiries are reviewed directly by lead developer Faruk Fatiu. You will receive an actionable response and project consultation within 24 business hours.
              </p>
            </div>

            {/* Social Media Links */}
            <div className="pt-1">
              <div className="text-xs font-mono uppercase tracking-wider text-[#A1A8A5] font-semibold mb-3">
                Corporate Social Presence
              </div>
              <div className="flex items-center gap-2.5">
                {settings.socialMedia?.github?.trim() && (
                  <a
                    href={settings.socialMedia.github.trim()}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Darex on GitHub"
                    className="w-10 h-10 rounded-lg bg-[#171A1A] border border-[#292E2C] flex items-center justify-center text-[#A1A8A5] hover:text-[#C8FF35] hover:border-[#C8FF35]/50 hover:bg-[#202424] transition-colors duration-150"
                  >
                    <Github className="w-4 h-4" strokeWidth={1.5} />
                  </a>
                )}
                {settings.socialMedia?.twitter?.trim() && (
                  <a
                    href={settings.socialMedia.twitter.trim()}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Darex on X/Twitter"
                    className="w-10 h-10 rounded-lg bg-[#171A1A] border border-[#292E2C] flex items-center justify-center text-[#A1A8A5] hover:text-[#C8FF35] hover:border-[#C8FF35]/50 hover:bg-[#202424] transition-colors duration-150"
                  >
                    <Twitter className="w-4 h-4" strokeWidth={1.5} />
                  </a>
                )}
                <a
                  href={instagramLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Faruk Fatiu on Instagram"
                  title="Instagram Profile"
                  className="w-10 h-10 rounded-lg bg-[#171A1A] border border-[#292E2C] flex items-center justify-center text-[#A1A8A5] hover:text-[#C8FF35] hover:border-[#C8FF35]/50 hover:bg-[#202424] transition-colors duration-150"
                >
                  <Instagram className="w-4 h-4" strokeWidth={1.5} />
                </a>
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Darex on WhatsApp"
                  className="w-10 h-10 rounded-lg bg-[#171A1A] border border-[#292E2C] flex items-center justify-center text-[#A1A8A5] hover:text-[#C8FF35] hover:border-[#C8FF35]/50 hover:bg-[#202424] transition-colors duration-150"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                </a>
              </div>
              <div className="mt-3">
                <a
                  href={COMPANY_INFO.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-[#C8FF35] hover:underline font-medium transition-colors"
                >
                  <Globe className="w-3.5 h-3.5" strokeWidth={1.6} />
                  <span>Darex Website</span>
                  <span className="text-[#A1A8A5] text-[11px]">&mdash; claritydarex.vercel.app</span>
                  <ExternalLink className="w-3 h-3 opacity-80" strokeWidth={1.6} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.35, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="bg-[#171A1A] border border-[#292E2C] rounded-2xl p-6 sm:p-8 md:p-10 relative">
              
              <form onSubmit={handleSubmit} className="space-y-6" id="darex-contact-form">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#292E2C]">
                  <div>
                    <h3 className="text-lg font-bold text-white">Project Inquiry Form</h3>
                    <p className="text-xs text-[#A1A8A5] mt-0.5">Please provide project details to receive an exact estimate</p>
                  </div>
                  <span className="text-xs font-mono text-[#C8FF35] font-semibold">* Required fields</span>
                </div>

                {/* Clean Success Notification */}
                {successMessage && (
                  <div
                    role="status"
                    className="p-4 rounded-xl bg-[#202424] border border-[#C8FF35]/60 flex items-start gap-3 text-white text-sm"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#C8FF35] shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <div className="font-semibold text-[#C8FF35]">Success</div>
                      <p className="text-xs text-white mt-0.5">{successMessage}</p>
                    </div>
                  </div>
                )}

                {/* Error Notification */}
                {errorMessage && (
                  <div
                    role="alert"
                    className="p-4 rounded-xl bg-rose-950/50 border border-rose-500/60 flex items-start gap-3 text-rose-100 text-sm"
                  >
                    <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <div className="font-semibold text-white">Please note</div>
                      <p className="text-xs text-rose-200 mt-0.5">{errorMessage}</p>
                    </div>
                  </div>
                )}

                {/* Two column Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-white mb-2">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Adeyemi Adeleke"
                      className="w-full px-4 py-3 rounded-lg bg-[#111313] border border-[#292E2C] text-white placeholder-[#A1A8A5]/60 focus:outline-none focus:border-[#C8FF35] focus:ring-1 focus:ring-[#C8FF35] text-sm transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-white mb-2">
                      Business Email Address *
                    </label>
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. adeyemi@company.com"
                      className="w-full px-4 py-3 rounded-lg bg-[#111313] border border-[#292E2C] text-white placeholder-[#A1A8A5]/60 focus:outline-none focus:border-[#C8FF35] focus:ring-1 focus:ring-[#C8FF35] text-sm transition-colors"
                    />
                  </div>
                </div>

                {/* Two column Phone & Company */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-semibold text-white mb-2">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      id="contact-phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. 08137941486"
                      className="w-full px-4 py-3 rounded-lg bg-[#111313] border border-[#292E2C] text-white placeholder-[#A1A8A5]/60 focus:outline-none focus:border-[#C8FF35] focus:ring-1 focus:ring-[#C8FF35] text-sm transition-colors font-mono"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-company" className="block text-xs font-semibold text-white mb-2">
                      Company or Brand Name
                    </label>
                    <input
                      type="text"
                      id="contact-company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="e.g. Apex Global Logistics"
                      className="w-full px-4 py-3 rounded-lg bg-[#111313] border border-[#292E2C] text-white placeholder-[#A1A8A5]/60 focus:outline-none focus:border-[#C8FF35] focus:ring-1 focus:ring-[#C8FF35] text-sm transition-colors"
                    />
                  </div>
                </div>

                {/* Service & Budget Two Columns */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-project-type" className="block text-xs font-semibold text-white mb-2">
                      Service Category *
                    </label>
                    <select
                      id="contact-project-type"
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg bg-[#111313] border border-[#292E2C] text-white focus:outline-none focus:border-[#C8FF35] focus:ring-1 focus:ring-[#C8FF35] text-sm transition-colors cursor-pointer"
                    >
                      {availableServices.map((serviceName) => (
                        <option key={serviceName} value={serviceName}>
                          {serviceName}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-budget" className="block text-xs font-semibold text-white mb-2">
                      Estimated Budget Range
                    </label>
                    <select
                      id="contact-budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg bg-[#111313] border border-[#292E2C] text-white focus:outline-none focus:border-[#C8FF35] focus:ring-1 focus:ring-[#C8FF35] text-sm transition-colors cursor-pointer"
                    >
                      <option value="Flexible / Discussion">Flexible / Open for discussion</option>
                      <option value="₦350,000 – ₦800,000 ($250 – $600)">₦350,000 – ₦800,000 ($250 – $600)</option>
                      <option value="₦800,000 – ₦2,500,000 ($600 – $1,800)">₦800,000 – ₦2,500,000 ($600 – $1,800)</option>
                      <option value="₦2,500,000 – ₦6,000,000 ($1,800 – $4,500)">₦2,500,000 – ₦6,000,000 ($1,800 – $4,500)</option>
                      <option value="₦6,000,000+ ($4,500+ Enterprise)">₦6,000,000+ ($4,500+ Enterprise Tier)</option>
                    </select>
                  </div>
                </div>

                {/* Message textarea */}
                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-white mb-2">
                    Project Goals &amp; Requirements *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Please outline your objectives, any reference websites, expected features, or target milestones..."
                    className="w-full px-4 py-3 rounded-lg bg-[#111313] border border-[#292E2C] text-white placeholder-[#A1A8A5]/60 focus:outline-none focus:border-[#C8FF35] focus:ring-1 focus:ring-[#C8FF35] text-sm transition-colors leading-relaxed"
                  />
                </div>

                {/* Submit Button & WhatsApp Alternative */}
                <div className="space-y-3 pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    id="contact-submit-btn"
                    className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-lg text-base font-semibold text-[#080909] bg-[#C8FF35] hover:bg-[#d6ff66] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF35] focus-visible:ring-offset-2 focus-visible:ring-offset-[#171A1A]"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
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
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </form>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
