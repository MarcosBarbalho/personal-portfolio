/**
 * @copyright 2026 Marcos Barbalho
 * @license Apache-2.0
 */

// Node Modules
import { useState, type FormEvent } from 'react';
import { CircleAlert, CircleCheck, LoaderCircle, Send } from 'lucide-react';

// Components
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

// Web3Forms access key (public by design; set in .env.local / host env vars)
const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as
  | string
  | undefined;

type Status = 'idle' | 'sending' | 'success' | 'error';

export const ContactForm = () => {
  const [status, setStatus] = useState<Status>('idle');

  if (!accessKey) return null;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    // Honeypot: real users never see or tick this field
    if (data.get('botcheck')) return;

    setStatus('sending');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: 'Contact from portfolio',
          from_name: 'Portfolio',
          name: data.get('name'),
          email: data.get('email'),
          message: data.get('message'),
        }),
      });
      const result = await response.json();

      if (!response.ok || !result.success) throw new Error(result.message);

      form.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  const sending = status === 'sending';

  return (
    <form
      onSubmit={handleSubmit}
      className='mt-8 flex flex-col gap-5'
    >
      <div className='grid gap-5 sm:grid-cols-2'>
        <div className='flex flex-col gap-2'>
          <Label htmlFor='contact-name'>Name</Label>
          <Input
            id='contact-name'
            name='name'
            autoComplete='name'
            required
            maxLength={100}
            disabled={sending}
            className='h-10'
          />
        </div>

        <div className='flex flex-col gap-2'>
          <Label htmlFor='contact-email'>Email</Label>
          <Input
            id='contact-email'
            name='email'
            type='email'
            autoComplete='email'
            required
            maxLength={200}
            disabled={sending}
            className='h-10'
          />
        </div>
      </div>

      <div className='flex flex-col gap-2'>
        <Label htmlFor='contact-message'>Message</Label>
        <Textarea
          id='contact-message'
          name='message'
          required
          minLength={10}
          maxLength={5000}
          disabled={sending}
          className='min-h-32'
        />
      </div>

      <input
        type='checkbox'
        name='botcheck'
        tabIndex={-1}
        autoComplete='off'
        aria-hidden='true'
        className='hidden'
      />

      <div className='flex flex-wrap items-center gap-4'>
        <Button
          type='submit'
          size='lg'
          disabled={sending}
        >
          {sending ? <LoaderCircle className='animate-spin' /> : <Send />}
          {sending ? 'Sending…' : 'Send message'}
        </Button>

        <p
          role='status'
          aria-live='polite'
          className='flex items-center gap-2 text-sm'
        >
          {status === 'success' && (
            <>
              <CircleCheck className='size-4 text-green-500' />
              Message sent! I'll get back to you soon.
            </>
          )}
          {status === 'error' && (
            <>
              <CircleAlert className='size-4 text-destructive' />
              Something went wrong. Please try again or email me directly.
            </>
          )}
        </p>
      </div>
    </form>
  );
};
