import FadeIn from './FadeIn';

const STEPS = [
  {
    number: '01',
    title: 'Échange & Analyse',
    text: 'Nous discutons de votre projet afin de comprendre vos besoins, vos objectifs et votre identité.',
  },
  {
    number: '02',
    title: 'Recherche & Conception',
    text: 'Je réalise des recherches et conçois une proposition créative adaptée à votre activité.',
  },
  {
    number: '03',
    title: 'Création',
    text: 'Je développe votre site web ou crée vos supports graphiques avec un design moderne, soigné et fonctionnel.',
  },
  {
    number: '04',
    title: 'Révisions',
    text: 'Vous partagez vos retours et les ajustements nécessaires sont effectués jusqu\'à validation.',
  },
  {
    number: '05',
    title: 'Livraison',
    text: 'Vous recevez un projet final prêt à être utilisé, accompagné des fichiers ou des accès nécessaires.',
  },
];

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="bg-transparent px-5 py-20 sm:px-8 sm:py-24 md:px-10 md:py-32"
    >
      <FadeIn delay={0} y={30}>
        <h2
          className="hero-heading mb-16 text-center font-black uppercase leading-none tracking-tight sm:mb-20 md:mb-24"
          style={{ fontSize: 'clamp(2.5rem, 10vw, 120px)' }}
        >
          Processus
        </h2>
      </FadeIn>

      <div className="mx-auto max-w-5xl">
        {STEPS.map((step, i) => (
          <FadeIn key={step.number} delay={i * 0.08} y={24}>
            <div
              className="flex flex-col gap-3 border-b border-white/10 py-8 sm:flex-row sm:items-start sm:gap-10 sm:py-10 md:gap-14"
            >
              <span
                className="shrink-0 font-black leading-none text-[#D7E2EA]"
                style={{ fontSize: 'clamp(2.5rem, 8vw, 100px)' }}
              >
                {step.number}
              </span>
              <div className="flex flex-col gap-2 pt-1 sm:pt-3">
                <h3
                  className="font-medium uppercase text-[#D7E2EA]"
                  style={{ fontSize: 'clamp(1.1rem, 2.2vw, 2rem)' }}
                >
                  {step.title}
                </h3>
                <p
                  className="max-w-2xl font-light leading-relaxed text-[#D7E2EA]/65"
                  style={{ fontSize: 'clamp(0.9rem, 1.5vw, 1.2rem)' }}
                >
                  {step.text}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
