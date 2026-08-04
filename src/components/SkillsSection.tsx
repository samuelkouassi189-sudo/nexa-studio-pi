import FadeIn from './FadeIn';

const GROUPS = [
  {
    title: 'Web Design',
    items: [
      'Sites vitrines professionnels',
      'Landing pages à forte conversion',
      'Design responsive (desktop, tablette, mobile)',
      'UI/UX centré sur l\'expérience utilisateur',
    ],
  },
  {
    title: 'Design Graphique',
    items: [
      'Affiches publicitaires',
      'Flyers et brochures',
      'Bannières web & réseaux sociaux',
      'Miniatures YouTube',
      'Présentations & portfolios haut de gamme',
    ],
  },
  {
    title: 'Outils & Technologies',
    items: [
      'Canva',
      'HTML5 / CSS3 / JavaScript',
      'Git & GitHub',
      'IA (ChatGPT, Claude, Gemini)',
    ],
  },
];

export default function SkillsSection() {
  return (
    <section className="bg-transparent px-5 pb-20 sm:px-8 sm:pb-24 md:px-10 md:pb-32">
      <FadeIn delay={0} y={30}>
        <h2
          className="hero-heading mb-14 text-center font-black uppercase leading-none tracking-tight sm:mb-20"
          style={{ fontSize: 'clamp(2.5rem, 10vw, 120px)' }}
        >
          Compétences
        </h2>
      </FadeIn>

      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3 md:gap-8">
        {GROUPS.map((group, i) => (
          <FadeIn key={group.title} delay={i * 0.12} y={28}>
            <div className="h-full rounded-[28px] border border-[#D7E2EA]/20 bg-white/10 p-6 backdrop-blur-md sm:p-8">
              <h3
                className="mb-6 font-medium uppercase tracking-wide text-[#D7E2EA]"
                style={{ fontSize: 'clamp(1.1rem, 2vw, 1.5rem)' }}
              >
                {group.title}
              </h3>
              <ul className="flex flex-col gap-3">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="border-t border-white/10 pt-3 font-light leading-snug text-[#D7E2EA]/70"
                    style={{ fontSize: 'clamp(0.9rem, 1.4vw, 1.05rem)' }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
