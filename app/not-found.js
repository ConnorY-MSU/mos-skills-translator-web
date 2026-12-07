import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="wrap page narrow">
      <h1>Page not found</h1>
      <p className="lead">That address does not match anything here.</p>
      <Link className="btn btn-primary" href="/">Go to the home page</Link>
    </div>
  );
}
