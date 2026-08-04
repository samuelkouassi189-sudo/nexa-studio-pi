import { useEffect, useRef, useState } from 'react';

const ALL_IMAGES = [
  'https://i.ytimg.com/vi/OcRSxR-NQcc/hqdefault.jpg',
  'https://i.ytimg.com/vi/ddYTvE5uZYA/hqdefault.jpg',
  'https://i.ytimg.com/vi/G7iko5BQht8/hqdefault.jpg',
  'https://i.ytimg.com/vi/h2kU4hNz7sI/hqdefault.jpg',
  '/images/projects/maison-lumiere-1.jpg',
  '/images/projects/food-app-2.jpg',
  '/images/projects/elite-1.jpg',
  '/images/projects/choco-frappe.jpg',
  '/images/projects/burger.jpg',
  '/images/projects/blueberry.jpg',
  '/images/projects/cafe-amer.jpg',
  'https://i.ytimg.com/vi/OcRSxR-NQcc/hqdefault.jpg',
  'https://i.ytimg.com/vi/ddYTvE5uZYA/hqdefault.jpg',
  'https://i.ytimg.com/vi/G7iko5BQht8/hqdefault.jpg',
  'https://i.ytimg.com/vi/h2kU4hNz7sI/hqdefault.jpg',
  '/images/projects/prime-1.jpg',
  '/images/projects/red-velvet.jpg',
  '/images/projects/avocado-frappe.jpg',
  '/images/projects/food-app-3.jpg',
  '/images/projects/elite-3.jpg',
  '/images/projects/maison-lumiere-2.jpg',
];

const ROW1 = ALL_IMAGES.slice(0, 11);
const ROW2 = ALL_IMAGES.slice(11);

function triple<T>(arr: T[]): T[] {
  return [...arr, ...arr, ...arr];
}

function MarqueeRow({
  images,
  offset,
  direction,
}: {
  images: string[];
  offset: number;
  direction: 'left' | 'right';
}) {
  const tiles = triple(images);
  const translate =
    direction === 'right' ? offset - 200 : -(offset - 200);

  return (
    <div
      className="flex gap-3"
      style={{
        willChange: 'transform',
        transform: `translateX(${translate}px)`,
      }}
    >
      {tiles.map((src, i) => (
        <img
          key={`${src}-${i}`}
          src={src}
          alt=""
          loading="lazy"
          className="h-[270px] w-[420px] shrink-0 rounded-2xl object-cover"
          width={420}
          height={270}
        />
      ))}
    </div>
  );
}

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const sectionTop = el.offsetTop;
      const next = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setOffset(next);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden bg-transparent pt-24 pb-10 sm:pt-32 md:pt-40"
      aria-hidden
    >
      <div className="flex flex-col gap-3">
        <MarqueeRow images={ROW1} offset={offset} direction="right" />
        <MarqueeRow images={ROW2} offset={offset} direction="left" />
      </div>
    </section>
  );
}
