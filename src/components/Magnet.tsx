import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';

type MagnetProps = {
  children: ReactNode;
  padding?: number;
  strength?: number;
  activeTransition?: string;
  inactiveTransition?: string;
  className?: string;
  style?: React.CSSProperties;
};

export default function Magnet({
  children,
  padding = 150,
  strength = 3,
  activeTransition = 'transform 0.3s ease-out',
  inactiveTransition = 'transform 0.6s ease-in-out',
  className,
  style,
}: MagnetProps) {
  const ref = useRef<HTMLDivElement>(null);
  const activeRef = useRef(false);
  const [transform, setTransform] = useState('translate3d(0px, 0px, 0)');
  const [transition, setTransition] = useState(inactiveTransition);

  const onMove = useCallback(
    (e: MouseEvent) => {
      const el = ref.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const within =
        e.clientX >= rect.left - padding &&
        e.clientX <= rect.right + padding &&
        e.clientY >= rect.top - padding &&
        e.clientY <= rect.bottom + padding;

      if (within) {
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = (e.clientX - cx) / strength;
        const dy = (e.clientY - cy) / strength;

        if (!activeRef.current) {
          activeRef.current = true;
          setTransition(activeTransition);
        }
        setTransform(`translate3d(${dx}px, ${dy}px, 0)`);
      } else if (activeRef.current) {
        activeRef.current = false;
        setTransition(inactiveTransition);
        setTransform('translate3d(0px, 0px, 0)');
      }
    },
    [padding, strength, activeTransition, inactiveTransition]
  );

  useEffect(() => {
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [onMove]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...style,
        transform,
        transition,
        willChange: 'transform',
      }}
    >
      {children}
    </div>
  );
}
