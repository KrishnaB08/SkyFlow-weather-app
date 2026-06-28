import React, { useState } from 'react';
import { Mail, Send, CheckCircle } from 'lucide-react';
import InputField from '../components/common/InputField.jsx';
import Button from '../components/common/Button.jsx';

const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="max-w-lg mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-8">
      <section className="text-center flex flex-col items-center gap-3">
        <Mail className="w-10 h-10 text-emerald-600 dark:text-emerald-400" />
        <h1 className="text-3xl font-extrabold text-slate-800 dark:text-slate-100">Contact Us</h1>
        <p className="text-slate-500 dark:text-slate-400">Have feedback or a question? We&apos;d love to hear from you.</p>
      </section>

      {sent ? (
        <div className="glass-card p-8 flex flex-col items-center gap-3 text-center">
          <CheckCircle className="w-12 h-12 text-emerald-500" />
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-200">Message sent!</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Thanks for reaching out. We&apos;ll get back to you soon.</p>
          <button
            onClick={() => setSent(false)}
            className="mt-2 text-sm text-emerald-600 dark:text-emerald-400 font-semibold hover:underline"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="glass-card p-8 flex flex-col gap-4">
          <InputField label="Name" id="contact-name" value={name} onChange={(e) => setName(e.target.value)} required />
          <InputField label="Email" id="contact-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-message" className="text-sm font-medium text-slate-700 dark:text-slate-300">Message</label>
            <textarea
              id="contact-message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={5}
              required
              className="w-full px-4 py-3 bg-white/70 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 resize-none"
              placeholder="Your message..."
            />
          </div>
          <Button type="submit" className="w-full py-3 flex items-center justify-center gap-2">
            <Send className="w-4 h-4" />
            Send Message
          </Button>
        </form>
      )}
    </div>
  );
};

export default Contact;
