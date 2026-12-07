'use client';

export default function Error({ reset }) {
  return (
    <div role="alert">
      <h1>Something went wrong</h1>
      <button type="button" onClick={reset}>Try again</button>
    </div>
  );
}
