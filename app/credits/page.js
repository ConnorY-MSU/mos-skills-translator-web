import PageHero from '@/components/PageHero';
import { pageOf, PHOTOS } from '@/lib/photos';

export const metadata = { title: 'Photo credits' };

export default function Page() {
  return (
    <>
      <PageHero photo="landing" eyebrow="Credits" title="Photography" lead="Public domain U.S. Marine Corps images, via DVIDS." />
      <div className="wrap page narrow">
        <ul className="credits">
          {Object.entries(PHOTOS).map(([key, p]) => (
            <li key={key} className="card">
              <strong>{p.alt}</strong>
              <span className="muted">Photo by {p.by}</span>
              <a href={pageOf(key)} target="_blank" rel="noopener noreferrer">View on DVIDS</a>
            </li>
          ))}
        </ul>
        <p className="fine">The appearance of U.S. Department of Defense visual information does not imply or constitute endorsement.</p>
      </div>
    </>
  );
}
