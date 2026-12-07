'use client';

export default function Error({ reset }) {
  return (
    <div className="wrap page narrow" role="alert">
      <h1>Something went wrong</h1>
      <button type="button" className="btn btn-primary" onClick={reset}>Try again</button>
    </div>
  );
}
