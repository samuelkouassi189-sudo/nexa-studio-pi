import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { FormEvent, useState } from 'react';

type ContactModalProps = {
  open: boolean;
  onClose: () => void;
};

export default function ContactModal({ open, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');

  const reset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setStatus('idle');
    setError('');
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Veuillez remplir tous les champs.');
      setStatus('error');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Veuillez entrer un e-mail valide.');
      setStatus('error');
      return;
    }

    setStatus('loading');
    setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Échec de l'envoi du message");
      }
      setStatus('success');
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Une erreur est survenue');
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center px-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            aria-label="Fermer le formulaire"
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={handleClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-title"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative w-full max-w-lg rounded-[28px] border border-white/10 bg-[#121212] p-6 sm:p-8 shadow-2xl"
          >
            <button
              type="button"
              onClick={handleClose}
              className="absolute right-4 top-4 rounded-full p-2 text-[#D7E2EA] transition-opacity hover:opacity-70"
              aria-label="Fermer"
            >
              <X size={22} />
            </button>

            <h2
              id="contact-title"
              className="hero-heading mb-2 text-3xl font-black uppercase tracking-tight sm:text-4xl"
            >
              Contact
            </h2>
            <p className="mb-6 text-sm font-light uppercase tracking-wide text-[#D7E2EA]/70">
              Donnons vie à votre projet ensemble
            </p>

            {status === 'success' ? (
              <div className="py-8 text-center">
                <p className="mb-6 text-lg font-medium text-[#D7E2EA]">
                  Message envoyé — je vous répondrai très bientôt.
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="relative rounded-full px-10 py-3.5 text-sm font-medium uppercase tracking-widest text-white"
                  style={{
                    background:
                      'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                    boxShadow:
                      '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
                    outline: '2px solid white',
                    outlineOffset: '-3px',
                  }}
                >
                  Fermer
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-medium uppercase tracking-wider text-[#D7E2EA]/80">
                    Nom
                  </span>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-[#D7E2EA] outline-none transition focus:border-[#B600A8]"
                    placeholder="Votre nom"
                    autoComplete="name"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-medium uppercase tracking-wider text-[#D7E2EA]/80">
                    E-mail
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-[#D7E2EA] outline-none transition focus:border-[#B600A8]"
                    placeholder="vous@email.com"
                    autoComplete="email"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-medium uppercase tracking-wider text-[#D7E2EA]/80">
                    Message
                  </span>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={4}
                    className="resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-[#D7E2EA] outline-none transition focus:border-[#B600A8]"
                    placeholder="Parlez-moi de votre projet..."
                  />
                </label>

                {status === 'error' && error && (
                  <p className="text-sm text-red-400">{error}</p>
                )}

                <div className="mt-2 flex justify-end">
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="relative rounded-full px-8 py-3 text-xs font-medium uppercase tracking-widest text-white transition-opacity hover:opacity-90 disabled:opacity-60 sm:px-10 sm:py-3.5 sm:text-sm md:px-12 md:py-4 md:text-base"
                    style={{
                      background:
                        'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                      boxShadow:
                        '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
                      outline: '2px solid white',
                      outlineOffset: '-3px',
                    }}
                  >
                    {status === 'loading' ? 'Envoi...' : 'Envoyer'}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
