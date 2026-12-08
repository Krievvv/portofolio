'use client';

import { useState } from 'react';
import { ArrowUpRight, Mail, Copy, Check, Send, CheckCircle2 } from 'lucide-react';

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function ContactForm() {
  const [emailSublabel, setEmailSublabel] = useState('fikrifirmansyh59@gmail.com');
  const [isCopied, setIsCopied] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const copyEmailAddress = () => {
    const emailToCopy = 'fikrifirmansyh59@gmail.com';
    const showCopiedState = () => {
      setIsCopied(true);
      setEmailSublabel('Copied!');
      setTimeout(() => {
        setIsCopied(false);
        setEmailSublabel(emailToCopy);
      }, 2200);
      triggerToast('Email copied to clipboard');
    };

    if (navigator.clipboard) {
      navigator.clipboard
        .writeText(emailToCopy)
        .then(showCopiedState)
        .catch(() => {
          triggerToast('Email copied to clipboard');
        });
    } else {
      const temp = document.createElement('input');
      temp.value = emailToCopy;
      document.body.appendChild(temp);
      temp.select();
      try {
        document.execCommand('copy');
        showCopiedState();
      } catch {
        triggerToast('Email copied to clipboard');
      }
      document.body.removeChild(temp);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (botcheck) {
      // Honeypot caught spam bot
      return;
    }

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      triggerToast('Please fill out all fields.');
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

    if (!accessKey) {
      const missingKeyMsg = 'Web3Forms key is missing. Add NEXT_PUBLIC_WEB3FORMS_KEY to .env.local.';
      console.error(missingKeyMsg);
      triggerToast(missingKeyMsg);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          subject: 'New Message from Portfolio',
          from_name: 'Fikri Portfolio',
        }),
      });

      const result = await response.json();
      console.log('Web3Forms response:', result);

      if (response.ok && result.success) {
        setName('');
        setEmail('');
        setMessage('');
        setBotcheck(false);
        triggerToast('Thank you! Your message has been sent successfully.');
      } else {
        const errorMsg = result.message || 'Failed to send message. Please try again.';
        console.error('Web3Forms Error:', errorMsg, result);
        triggerToast(errorMsg);
      }
    } catch (error) {
      console.error('Web3Forms Request Error:', error);
      triggerToast('Network error: Failed to send message. Please check your connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* White Header + Direct Social Cards */}
      <div className="bg-pure border-b border-hairline py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
            <div className="md:col-span-7 enter-left">
              <h1 className="font-sans text-5xl sm:text-6xl font-extrabold tracking-tight text-heading mb-5">
                contact.
              </h1>
              <p className="text-lg text-heading font-medium leading-relaxed mb-2">
                Get in touch with me via social links or send me an email directly.
              </p>
              <p className="text-sm text-neutral-500 mb-8">
                Based in Surabaya, Indonesia &middot; Open to Software Engineering &amp; IT Opportunities
              </p>

              {/* 2x2 Social & Copy Email Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-3.5">
                {/* GitHub */}
                <a
                  href="https://github.com/Krievvv"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 p-4 rounded-xl border border-hairline hover:border-heading bg-pure hover:bg-offwhite transition-all"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="w-10 h-10 rounded-lg bg-[#181717] text-white flex items-center justify-center shrink-0">
                      <GithubIcon className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-sm font-bold text-heading">GitHub</span>
                      <span className="block text-xs font-mono text-bodytext truncate">
                        @Krievvv
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-heading shrink-0 transition-colors" />
                </a>

                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/fikri-firmansyah13/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 p-4 rounded-xl border border-hairline hover:border-heading bg-pure hover:bg-offwhite transition-all"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="w-10 h-10 rounded-lg bg-[#0A66C2] text-white flex items-center justify-center shrink-0">
                      <LinkedinIcon className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-sm font-bold text-heading">LinkedIn</span>
                      <span className="block text-xs font-mono text-bodytext truncate">
                        Fikri Firmansyah
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-heading shrink-0 transition-colors" />
                </a>

                {/* One-Click Copy Email */}
                <button
                  type="button"
                  onClick={copyEmailAddress}
                  className="group text-left flex items-center gap-3 p-4 rounded-xl border border-hairline hover:border-heading bg-pure hover:bg-offwhite transition-all"
                >
                  <span className="w-10 h-10 rounded-lg bg-[#EA4335] text-white flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="block text-sm font-bold text-heading">
                        {isCopied ? 'Copied!' : 'Copy Email'}
                      </span>
                      {isCopied ? (
                        <Check className="w-4 h-4 text-emerald shrink-0 transition-colors" />
                      ) : (
                        <Copy className="w-4 h-4 text-neutral-400 group-hover:text-heading shrink-0 transition-colors" />
                      )}
                    </div>
                    <span
                      id="contact-email-sublabel"
                      className={`block text-[11px] xl:text-xs font-mono break-all ${
                        isCopied ? 'text-emerald font-medium' : 'text-bodytext'
                      }`}
                    >
                      {emailSublabel}
                    </span>
                  </div>
                </button>

                {/* Instagram */}
                <a
                  href="https://www.instagram.com/firmansyh13__/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 p-4 rounded-xl border border-hairline hover:border-heading bg-pure hover:bg-offwhite transition-all"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="w-10 h-10 rounded-lg bg-[#E4405F] text-white flex items-center justify-center shrink-0">
                      <InstagramIcon className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-sm font-bold text-heading">Instagram</span>
                      <span className="block text-xs font-mono text-bodytext truncate">
                        @firmansyh13__
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-heading shrink-0 transition-colors" />
                </a>
              </div>
            </div>

            {/* Right Portrait Card */}
            <div className="md:col-span-5 enter-right flex justify-center md:justify-end">
              <div className="relative w-full max-w-xs rounded-2xl overflow-hidden border border-hairline bg-offwhite shadow-sm aspect-square flex items-end justify-center pt-5">
                <img
                  src="/images/fotokulagi-removebg-preview.png"
                  alt="Contact Fikri Firmansyah"
                  className="w-full h-full object-contain object-bottom"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Off-White Email Form */}
      <div className="bg-offwhite py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <h2 className="font-sans text-2xl font-bold text-heading mb-6">Send me an email</h2>
          <form
            id="contact-form"
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl border border-neutral-200 p-6 sm:p-8"
          >
            {/* Honeypot field for spam prevention */}
            <input
              type="checkbox"
              name="botcheck"
              className="hidden"
              style={{ display: 'none' }}
              tabIndex={-1}
              autoComplete="off"
              checked={botcheck}
              onChange={(e) => setBotcheck(e.target.checked)}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono font-medium text-heading mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-4 py-3 rounded-xl border border-hairline bg-offwhite focus:bg-pure focus:outline-none focus:border-heading text-sm text-heading transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-mono font-medium text-heading mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full px-4 py-3 rounded-xl border border-hairline bg-offwhite focus:bg-pure focus:outline-none focus:border-heading text-sm text-heading transition-colors"
                  />
                </div>
              </div>
              <div className="flex flex-col">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-mono font-medium text-heading mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your engineering role, project, or collaboration idea..."
                  className="w-full flex-1 px-4 py-3 rounded-xl border border-hairline bg-offwhite focus:bg-pure focus:outline-none focus:border-heading text-sm text-heading transition-colors resize-none"
                ></textarea>
              </div>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-heading hover:bg-neutral-800 text-pure text-sm font-medium transition-colors disabled:opacity-60 disabled:cursor-not-allowed shadow-sm"
              >
                <span>{isSubmitting ? 'Sending...' : 'Send email'}</span>
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Floating Toast Notification */}
      <div
        id="toast"
        className={`fixed bottom-6 right-6 z-50 transition-all duration-300 bg-heading text-pure text-xs font-mono px-4 py-3 rounded-xl shadow-lg flex items-center gap-2.5 ${
          toastMessage ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <CheckCircle2 className="w-4 h-4 text-emerald" />
        <span id="toast-message">{toastMessage || 'Done'}</span>
      </div>
    </>
  );
}
