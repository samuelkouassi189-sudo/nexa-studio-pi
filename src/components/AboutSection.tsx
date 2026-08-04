import AnimatedText from './AnimatedText';
import ContactButton from './ContactButton';
import FadeIn from './FadeIn';

const DECOR = {
  moon: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png',
  object:
    'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png',
  lego: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png',
  group:
    'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png',
};

const ABOUT_TEXT =
  "Je m'appelle Samuel Kouassi. Je suis designer web et créateur digital, fondateur de Nexa Studio. Je conçois des sites web, des identités visuelles, des vidéos d'animation et des portfolios pour des institutions et des marques qui veulent une image à la hauteur de leur travail. Mon approche : un seul interlocuteur, du premier visuel jusqu'au site final. Un bon design se juge sur le résultat, pas sur le discours.";

type AboutSectionProps = {
  onContact: () => void;
};

export default function AboutSection({ onContact }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-transparent px-5 py-20 sm:px-8 md:px-10"
    >
      <FadeIn
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute top-[4%] left-[1%] z-0 w-[120px] sm:left-[2%] sm:w-[160px] md:left-[4%] md:w-[210px]"
      >
        <img src={DECOR.moon} alt="" className="h-auto w-full" draggable={false} />
      </FadeIn>

      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute bottom-[8%] left-[3%] z-0 w-[100px] sm:left-[6%] sm:w-[140px] md:left-[10%] md:w-[180px]"
      >
        <img src={DECOR.object} alt="" className="h-auto w-full" draggable={false} />
      </FadeIn>

      <FadeIn
        delay={0.15}
        x={80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute top-[4%] right-[1%] z-0 w-[120px] sm:right-[2%] sm:w-[160px] md:right-[4%] md:w-[210px]"
      >
        <img src={DECOR.lego} alt="" className="h-auto w-full" draggable={false} />
      </FadeIn>

      <FadeIn
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute bottom-[8%] right-[3%] z-0 w-[130px] sm:right-[6%] sm:w-[170px] md:right-[10%] md:w-[220px]"
      >
        <img src={DECOR.group} alt="" className="h-auto w-full" draggable={false} />
      </FadeIn>

      <div className="relative z-10 flex w-full max-w-4xl flex-col items-center">
        <div className="flex w-full flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40} className="w-full text-center">
            <h2
              className="hero-heading text-center font-black uppercase leading-none tracking-tight"
              style={{ fontSize: 'clamp(2.5rem, 10vw, 140px)' }}
            >
              À propos
            </h2>
            <p className="mt-4 text-sm font-light uppercase tracking-widest text-[#D7E2EA]/60 sm:text-base">
              Nexa Studio · Côte d&apos;Ivoire
            </p>
          </FadeIn>

          <AnimatedText
            text={ABOUT_TEXT}
            className="max-w-[620px] text-center font-medium leading-relaxed text-[#D7E2EA]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          />
        </div>

        <div className="mt-16 sm:mt-20 md:mt-24">
          <FadeIn delay={0.2} y={20}>
            <ContactButton onClick={onContact} label="Me contacter" />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
