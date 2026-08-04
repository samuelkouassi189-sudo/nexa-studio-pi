import { CheckCircle2 } from 'lucide-react';
import FadeIn from './FadeIn';

const REASONS = [
  'Design moderne et soigné',
  'Sites web rapides et adaptés à tous les appareils',
  'Visuels créatifs et impactants',
  'Écoute et accompagnement tout au long du projet',
  'Respect des délais de livraison',
  'Solutions personnalisées selon vos besoins',
];

export default function WhySection() {
  return (
    <section className="bg-transparent px-5 pb-20 sm:px-8 sm:pb-24 md:px-10 md:pb-32">
      <div className="mx-auto max-w-5xl">
        <FadeIn delay={0} y={30}>
          <h2
            className="hero-heading mb-6 text-center font-black uppercase"
            style={{ fontSize: 'clamp(2.2rem, 8vw, 100px)' }}
          >
            Pourquoi moi
          </h2>
          <p
            className="mx-auto mb-14 max-w-2xl text-center font-light leading-relaxed text-[#D7E2EA]/70 md:mb-20"
            style={{ fontSize: 'clamp(0.95rem, 1.6vw, 1.2rem)' }}
          >
            Choisir mes services, c&apos;est opter pour un design qui allie
            créativité, stratégie et professionnalisme. Chaque projet est conçu
            avec soin pour refléter votre identité, capter l&apos;attention de
            votre audience et atteindre vos objectifs.
          </p>
        </FadeIn>

        <div className="grid gap-4 sm:grid-cols-2 md:gap-6">
          {REASONS.map((reason, i) => (
            <FadeIn key={reason} delay={i * 0.08} y={20}>
              <div className="flex items-start gap-4 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md sm:p-6">
                <CheckCircle2
                  className="mt-0.5 shrink-0 text-[#B600A8]"
                  size={24}
                />
                <p
                  className="font-medium leading-snug text-[#D7E2EA]"
                  style={{ fontSize: 'clamp(0.95rem, 1.5vw, 1.15rem)' }}
                >
                  {reason}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
