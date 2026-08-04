import { Quote } from 'lucide-react';
import FadeIn from './FadeIn';

const TESTIMONIALS = [
  {
    quote:
      'Très satisfait du résultat. Le site est élégant, rapide et parfaitement adapté à notre activité.',
    role: 'Client — Site web',
  },
  {
    quote:
      'Des visuels créatifs, une livraison dans les délais et un accompagnement professionnel du début à la fin.',
    role: 'Client — Design graphique',
  },
];

export default function TestimonialsSection() {
  return (
    <section className="bg-transparent px-5 pb-20 sm:px-8 sm:pb-24 md:px-10 md:pb-28">
      <FadeIn delay={0} y={30}>
        <h2
          className="hero-heading mb-14 text-center font-black uppercase leading-none tracking-tight sm:mb-20"
          style={{ fontSize: 'clamp(2.2rem, 9vw, 110px)' }}
        >
          Témoignages
        </h2>
      </FadeIn>

      <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2 md:gap-8">
        {TESTIMONIALS.map((t, i) => (
          <FadeIn key={t.role} delay={i * 0.12} y={24}>
            <blockquote className="relative h-full rounded-[28px] border border-[#D7E2EA]/20 bg-white/10 p-7 backdrop-blur-md sm:p-9">
              <Quote className="mb-5 text-[#B600A8]" size={32} />
              <p
                className="mb-6 font-medium leading-relaxed text-[#D7E2EA]"
                style={{ fontSize: 'clamp(1rem, 1.8vw, 1.25rem)' }}
              >
                “{t.quote}”
              </p>
              <footer className="text-sm font-light uppercase tracking-wider text-[#D7E2EA]/55">
                {t.role}
              </footer>
            </blockquote>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
