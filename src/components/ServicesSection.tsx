import { useEffect, useState } from 'react';
import FadeIn from './FadeIn';

export type Service = {
  id: number;
  number: string;
  name: string;
  description: string;
  sort_order: number;
};

export default function ServicesSection() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await fetch('/api/services');
        if (!res.ok) throw new Error('Impossible de charger les services');
        const data = await res.json();
        setServices(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erreur de chargement');
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  return (
    <section
      id="services"
      className="rounded-t-[40px] border-t border-white/10 bg-[#0C0C0C]/45 px-5 py-20 backdrop-blur-md sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <FadeIn delay={0} y={30}>
        <h2
          className="hero-heading mb-6 text-center font-black uppercase"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Services
        </h2>
        <p
          className="mx-auto mb-16 max-w-2xl text-center font-light leading-relaxed text-[#D7E2EA]/70 sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(0.95rem, 1.6vw, 1.2rem)' }}
        >
          J&apos;accompagne les entreprises, les marques et les entrepreneurs dans
          la création de solutions digitales et visuelles qui renforcent leur
          image et leur présence en ligne.
        </p>
      </FadeIn>

      <div className="mx-auto w-full max-w-5xl">
        {loading && (
          <div className="flex justify-center py-16">
            <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#D7E2EA]/20 border-t-[#D7E2EA]" />
          </div>
        )}

        {error && !loading && (
          <p className="py-10 text-center text-[#D7E2EA]/60">{error}</p>
        )}

        {!loading &&
          !error &&
          services.map((service, i) => (
            <FadeIn key={service.id} delay={i * 0.1} y={30}>
              <div className="flex flex-col gap-4 border-b border-white/15 py-8 sm:flex-row sm:items-center sm:gap-8 sm:py-10 md:gap-12 md:py-12">
                <span
                  className="shrink-0 font-black leading-none text-[#D7E2EA]"
                  style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
                >
                  {service.number}
                </span>
                <div className="flex flex-col gap-2 sm:gap-3">
                  <h3
                    className="font-medium uppercase text-[#D7E2EA]"
                    style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                  >
                    {service.name}
                  </h3>
                  <p
                    className="max-w-2xl font-light leading-relaxed text-[#D7E2EA]/65"
                    style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                  >
                    {service.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
      </div>
    </section>
  );
}
