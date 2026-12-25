import { profileInfo } from '@/data/profile';

export function Footer() {
  return (
    <footer className="rodape">
      <p>
        © {new Date().getFullYear()} {profileInfo.fullName}
      </p>
      <p>Cuiabá, Mato Grosso</p>
    </footer>
  );
}
