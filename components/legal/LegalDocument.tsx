import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./legal.module.css";

export type LegalSection = { id: string; title: string; content: ReactNode };
export const legalEmail = <a href="mailto:info@theheirmarkframework.com">info@theheirmarkframework.com</a>;

export default function LegalDocument({ title, introduction, sections }: { title: string; introduction: string; sections: LegalSection[] }) {
  return <main id="main-content" tabIndex={-1} className={styles.page}>
    <div className={styles.container}>
      <header><p className={styles.eyebrow}>HEIRMARK · LEGAL</p><h1>{title}</h1>
        <p className={styles.draft}>Effective November 28, 2026</p>
        <p>{introduction}</p>
      </header>
      <nav aria-label={`${title} contents`} className={styles.contents}>
        <h2>On this page</h2><ol>{sections.map(section => <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>)}</ol>
      </nav>
      {sections.map(section => <section id={section.id} key={section.id} className={styles.section} aria-labelledby={`${section.id}-title`}>
        <h2 id={`${section.id}-title`}>{section.title}</h2>{section.content}
      </section>)}
      <nav aria-label="Legal documents" className={styles.related}><Link href="/privacy">Privacy Policy</Link><Link href="/terms">Terms of Use</Link></nav>
    </div>
  </main>;
}
