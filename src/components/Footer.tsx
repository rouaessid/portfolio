import { profile } from '../data/profile';

export default function Footer() {
  return (
    <footer className="border-t border-ink-600 py-8">
      <div className="container-x flex flex-col justify-between gap-2 font-mono text-xs text-slate-500 sm:flex-row">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>{profile.title} · {profile.location}</span>
      </div>
    </footer>
  );
}
