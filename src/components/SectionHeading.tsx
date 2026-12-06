import type { ReactNode } from 'react';

export default function SectionHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <header className="mb-10 max-w-2xl">
      <p className="label text-signal">{eyebrow}</p>
      <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">{title}</h2>
      {children && <p className="mt-4 text-slate-400">{children}</p>}
    </header>
  );
}
