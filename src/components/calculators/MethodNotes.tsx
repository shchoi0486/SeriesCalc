import Link from 'next/link';
import type { ReactNode } from 'react';

type Source = { href: string; label: string };

type Props = {
  title: string;
  children: ReactNode;
  sources: Source[];
  sourcesTitle: string;
  guide: Source;
};

export default function MethodNotes({ title, children, sources, sourcesTitle, guide }: Props) {
  return (
    <section id="method-notes" aria-labelledby="method-notes-heading" className="scroll-mt-24 rounded-lg border bg-muted/30 p-4 sm:p-6 space-y-4 text-sm leading-relaxed text-muted-foreground">
      <h3 id="method-notes-heading" className="text-lg font-bold text-foreground">{title}</h3>
      {children}
      <div className="space-y-2 border-t pt-3">
        <p className="font-semibold text-foreground">{sourcesTitle}</p>
        <ul className="list-disc pl-5 space-y-1">
          {sources.map(({ href, label }) => <li key={href}><a className="text-primary underline" href={href}>{label}</a></li>)}
        </ul>
        <p><Link href={guide.href} className="text-primary underline">{guide.label}</Link></p>
      </div>
    </section>
  );
}
