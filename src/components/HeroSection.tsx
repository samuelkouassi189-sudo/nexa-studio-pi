import ContactButton from './ContactButton';
import FadeIn from './FadeIn';
import Magnet from './Magnet';

const NAV_LINKS = [
  { label: 'À propos', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projets', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const PORTRAIT_URL =
  'https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png';

type HeroSectionProps = {
  onContact: () => void;
};

export default function HeroSection({ onContact }: HeroSectionProps) {
  const scrollTo = (href: string) => {
    if (href === '#contact') {
      onContact();
      return;
    }
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      className="relative flex h-screen flex-col bg-transparent"
      style={{ overflowX: 'clip' }}
    >
      <FadeIn delay={0} y={-20} className="relative z-30 w-full">
        <nav className="flex w-full items-center justify-between px-6 pt-6 md:px-10 md:pt-8">
          <div className="hidden items-center gap-3 sm:flex">
            <img
              src="/images/nexa-logo.png"
              alt="Nexa Studio"
              className="h-8 w-8 object-contain md:h-10 md:w-10"
            />
            <span className="text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/80 md:text-sm">
              Nexa Studio
            </span>
          </div>
          <div className="flex w-full items-center justify-between sm:w-auto sm:gap-8 md:gap-12 lg:gap-16">
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                type="button"
                onClick={() => scrollTo(link.href)}
                className="font-medium uppercase tracking-wider text-[#D7E2EA] text-sm md:text-lg lg:text-[1.4rem] transition-opacity duration-200 hover:opacity-70"
              >
                {link.label}
              </button>
            ))}
          </div>
        </nav>
      </FadeIn>

      <div className="relative z-20 flex flex-1 flex-col">
        <div className="overflow-hidden">
          <FadeIn delay={0.15} y={40}>
            <h1 className="hero-heading mt-6 w-full whitespace-nowrap text-center font-black uppercase leading-none tracking-tight text-[12vw] sm:mt-4 sm:text-[13vw] md:-mt-5 md:text-[14vw] lg:text-[15vw]">
              Salut, samuel
            </h1>
          </FadeIn>
        </div>

        <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 w-[280px] -translate-x-1/2 -translate-y-1/2 sm:pointer-events-auto sm:top-auto sm:bottom-0 sm:w-[360px] sm:translate-y-0 md:w-[440px] lg:w-[520px]">
          <FadeIn delay={0.6} y={30}>
            <Magnet
              padding={150}
              strength={3}
              activeTransition="transform 0.3s ease-out"
              inactiveTransition="transform 0.6s ease-in-out"
              className="pointer-events-auto"
            >
              <img
                src={PORTRAIT_URL}
                alt="Samuel Kouassi — Web designer & créateur digital"
                className="h-auto w-full select-none object-contain drop-shadow-2xl"
                draggable={false}
              />
            </Magnet>
          </FadeIn>
        </div>

        <div className="relative z-20 mt-auto flex items-end justify-between px-6 pb-7 sm:px-8 sm:pb-8 md:px-10 md:pb-10">
          <FadeIn delay={0.35} y={20}>
            <p
              className="max-w-[180px] font-light uppercase leading-snug tracking-wide text-[#D7E2EA] sm:max-w-[240px] md:max-w-[300px]"
              style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
            >
              Votre marque mérite un battement de cœur.
            </p>
          </FadeIn>

          <FadeIn delay={0.5} y={20}>
            <ContactButton onClick={onContact} label="Me contacter" />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
