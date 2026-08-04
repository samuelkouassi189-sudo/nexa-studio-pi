import { useEffect, useState } from 'react';
import FadeIn from './FadeIn';
import TabletFrame from './TabletFrame';

export type Project = {
  id: number;
  number: string;
  name: string;
  category: string;
  live_url: string;
  image_col1_top: string;
  image_col1_bottom: string;
  image_col2: string;
  sort_order: number;
};

/** Extract YouTube video id from watch / youtu.be / embed URLs stored in image_col1_top */
function extractVideoId(value: string | null | undefined): string | null {
  if (!value) return null;
  const raw = value.trim();
  // plain id
  if (/^[\w-]{11}$/.test(raw)) return raw;
  try {
    const url = new URL(raw);
    if (url.hostname.includes('youtu.be')) {
      return url.pathname.replace('/', '') || null;
    }
    const v = url.searchParams.get('v');
    if (v) return v;
    const parts = url.pathname.split('/').filter(Boolean);
    const embedIdx = parts.indexOf('embed');
    if (embedIdx >= 0 && parts[embedIdx + 1]) return parts[embedIdx + 1];
    const shortsIdx = parts.indexOf('shorts');
    if (shortsIdx >= 0 && parts[shortsIdx + 1]) return parts[shortsIdx + 1];
  } catch {
    return null;
  }
  return null;
}

export default function ProjectsSection() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch('/api/projects');
        if (!res.ok) throw new Error('Impossible de charger les projets');
        const data = (await res.json()) as Project[];
        setProjects(
          data
            .filter((p) => p.name && p.number && !p.name.startsWith('_'))
            .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
        );
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erreur de chargement');
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 rounded-t-[40px] border-t border-white/10 bg-[#0C0C0C]/40 px-5 pb-24 pt-20 backdrop-blur-md sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:pt-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pt-32"
    >
      <FadeIn delay={0} y={40} className="mb-6 text-center sm:mb-8">
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Projets
        </h2>
        <p
          className="mx-auto mt-6 max-w-2xl font-light leading-relaxed text-[#D7E2EA]/65"
          style={{ fontSize: 'clamp(0.95rem, 1.6vw, 1.2rem)' }}
        >
          Sites livrés pour des marques et professionnels — aperçu en tablette
          avec démo vidéo et lien live.
        </p>
      </FadeIn>

      {loading && (
        <div className="flex justify-center py-24">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#D7E2EA]/20 border-t-[#D7E2EA]" />
        </div>
      )}

      {error && !loading && (
        <p className="py-16 text-center text-[#D7E2EA]/60">{error}</p>
      )}

      {!loading && !error && projects.length > 0 && (
        <div className="mx-auto mt-14 grid max-w-6xl gap-14 sm:mt-20 sm:gap-16 md:grid-cols-2 md:gap-x-10 md:gap-y-20">
          {projects.map((project, i) => {
            const videoId = extractVideoId(project.image_col1_top);
            return (
              <FadeIn key={project.id} delay={(i % 2) * 0.1} y={36}>
                <article className="flex h-full flex-col items-center">
                  <div className="mb-6 flex w-full max-w-[520px] items-end justify-between gap-4 px-1">
                    <div>
                      <span className="mb-1 block text-sm font-light uppercase tracking-widest text-[#D7E2EA]/55">
                        {project.number} · {project.category}
                      </span>
                      <h3
                        className="font-medium uppercase leading-tight text-[#D7E2EA]"
                        style={{ fontSize: 'clamp(1.15rem, 2.2vw, 1.75rem)' }}
                      >
                        {project.name}
                      </h3>
                    </div>
                  </div>

                  {videoId ? (
                    <TabletFrame
                      title={project.name}
                      videoId={videoId}
                      liveUrl={project.live_url || '#'}
                    />
                  ) : (
                    <div className="w-full max-w-[520px] overflow-hidden rounded-[2rem] border border-white/15">
                      <img
                        src={project.image_col2 || project.image_col1_bottom}
                        alt={project.name}
                        className="aspect-[4/3] w-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  )}
                </article>
              </FadeIn>
            );
          })}
        </div>
      )}
    </section>
  );
}
