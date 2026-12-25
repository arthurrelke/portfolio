import { ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { Link, useNavigate } from 'react-router-dom';

interface Props {
  slug: string;
  className?: string;
  children: ReactNode;
  onFocus?: () => void;
  onPointerEnter?: () => void;
}

/** Link de projeto: a imagem de prévia cresce até virar a capa da página. */
export function CasoLink({ slug, children, ...resto }: Props) {
  const navigate = useNavigate();
  const to = `/project/${slug}`;
  return (
    <Link
      to={to}
      {...resto}
      onClick={(e) => {
        const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!document.startViewTransition || semMovimento || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        document.startViewTransition(() => {
          flushSync(() => navigate(to));
          window.scrollTo(0, 0);
        });
      }}
    >
      {children}
    </Link>
  );
}
