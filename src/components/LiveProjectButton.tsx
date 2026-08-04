type LiveProjectButtonProps = {
  href?: string;
  className?: string;
};

export default function LiveProjectButton({
  href = '#',
  className = '',
}: LiveProjectButtonProps) {
  const isExternal = href.startsWith('http');

  return (
    <a
      href={href}
      {...(isExternal
        ? { target: '_blank', rel: 'noopener noreferrer' }
        : {})}
      className={`inline-flex items-center justify-center rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base transition-colors duration-200 hover:bg-[#D7E2EA]/10 ${className}`}
    >
      Voir le projet
    </a>
  );
}
