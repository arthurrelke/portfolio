import { Link, useLocation } from 'react-router-dom';
import { profileInfo } from '@/data/profile';

const itens = [
  { to: '/#projetos', label: 'Projetos' },
  { to: '/#sobre', label: 'Sobre' },
  { to: '/#contato', label: 'Contato' },
  { to: '/curriculo', label: 'Currículo' },
];

export function Header() {
  const sobreImagem = useLocation().pathname === '/';
  return (
    <header className={sobreImagem ? 'topo sobre-imagem' : 'topo'}>
      <Link to="/" className="topo-nome" aria-label="Arthur Relke, início">
        {profileInfo.name}
      </Link>
      <nav aria-label="Principal">
        {itens.map((i) => (
          <Link key={i.to} to={i.to}>
            {i.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
