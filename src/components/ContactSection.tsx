import { Instagram, Mail, MessageCircle, Phone } from 'lucide-react';
import ContactButton from './ContactButton';
import FadeIn from './FadeIn';

type ContactSectionProps = {
  onContact: () => void;
};

export default function ContactSection({ onContact }: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="relative z-10 -mt-6 rounded-t-[40px] border-t border-white/10 bg-[#0C0C0C]/45 px-5 py-20 backdrop-blur-md sm:-mt-8 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-4xl text-center">
        <FadeIn delay={0} y={30}>
          <h2
            className="hero-heading mb-6 font-black uppercase"
            style={{ fontSize: 'clamp(2.5rem, 10vw, 120px)' }}
          >
            Contact
          </h2>
          <p
            className="mx-auto mb-12 max-w-2xl font-light leading-relaxed text-[#D7E2EA]/70"
            style={{ fontSize: 'clamp(0.95rem, 1.7vw, 1.25rem)' }}
          >
            Vous avez un projet de site web ou de design graphique ? Je serai
            ravi d&apos;échanger avec vous et de donner vie à vos idées.
            Transformons vos idées en une identité digitale moderne, créative et
            performante.
          </p>
        </FadeIn>

        <FadeIn delay={0.15} y={20}>
          <div className="mb-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-6">
            <a
              href="https://wa.me/2250502354176"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-medium uppercase tracking-wider text-[#D7E2EA] transition hover:bg-white/15 sm:text-base"
            >
              <MessageCircle size={18} />
              WhatsApp
            </a>
            <a
              href="tel:+2250502354176"
              className="flex items-center gap-3 rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-medium uppercase tracking-wider text-[#D7E2EA] transition hover:bg-white/15 sm:text-base"
            >
              <Phone size={18} />
              +225 05 02 35 41 76
            </a>
            <a
              href="mailto:samuelkouassi189@gmail.com"
              className="flex items-center gap-3 rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-medium uppercase tracking-wider text-[#D7E2EA] transition hover:bg-white/15 sm:text-base"
            >
              <Mail size={18} />
              E-mail
            </a>
          </div>
        </FadeIn>

        <FadeIn delay={0.25} y={20}>
          <ContactButton onClick={onContact} label="Envoyer un message" />
          <p className="mt-8 flex items-center justify-center gap-2 text-sm font-light uppercase tracking-wider text-[#D7E2EA]/55">
            <Instagram size={16} />
            TikTok & Instagram — Nexa Studio
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
