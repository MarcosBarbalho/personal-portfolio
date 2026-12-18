/**
 * @copyright 2026 Marcos Barbalho
 * @license Apache-2.0
 */

// Node Modules
import { useEffect, useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';

// Components
import { SectionHeader } from '@/components/SectionHeader';
import { ContactForm } from '@/components/ContactForm';
import { Button } from '@/components/ui/button';

// Constants
import { contactEmail, socialLinks } from '@/constants';

export const Contact = () => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timeout = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timeout);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopied(true);
    } catch {
      // Clipboard API blocked or unavailable: fall back to a hidden textarea
      const textarea = document.createElement('textarea');
      textarea.value = contactEmail;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      setCopied(document.execCommand('copy'));
      textarea.remove();
    }
  };

  return (
    <section
      className='mt-30 scroll-mt-10'
      id='contact'
    >
      <SectionHeader
        subtitle='Contact'
        title="Let's build something together"
      />

      <p className='mt-4 text-neutral-300'>
        Have a project in mind, an opportunity, or just want to talk about
        software? Send me a message below or reach out directly.
      </p>

      <ContactForm />

      <div className='mt-8 flex flex-wrap gap-3'>
        {contactEmail && (
          <Button
            type='button'
            size='lg'
            variant='outline'
            onClick={copyEmail}
            aria-label={
              copied ? 'Email copied' : `Copy email address ${contactEmail}`
            }
            title='Copy email address'
          >
            <Mail />
            {contactEmail}
            {copied ? <Check className='text-green-500' /> : <Copy />}
            <span
              aria-live='polite'
              className='sr-only'
            >
              {copied ? 'Copied!' : ''}
            </span>
          </Button>
        )}

        {socialLinks.map((social) => {
          const Icon = social.icon;

          return (
            <Button
              key={social.label}
              asChild
              size='lg'
              variant='outline'
            >
              <a
                href={social.link}
                target='_blank'
                rel='noopener noreferrer'
              >
                <Icon />
                {social.label}
              </a>
            </Button>
          );
        })}
      </div>
    </section>
  );
};
