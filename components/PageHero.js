import Image from 'next/image';
import { srcOf } from '@/lib/photos';

// The photo band at the top of every inner page.
export default function PageHero({ photo, eyebrow, title, lead }) {
  return (
    <section className="page-hero">
      <Image src={srcOf(photo)} alt="" fill priority sizes="100vw" />
      <div className="wrap">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{lead}</p>
      </div>
    </section>
  );
}
