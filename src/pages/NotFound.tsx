import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="container-x py-32 text-center">
      <p className="label text-signal">404</p>
      <h1 className="mt-3 text-3xl font-semibold">This page does not exist</h1>
      <p className="mt-3 text-slate-400">The link may be outdated or the project may have been renamed.</p>
      <Link to="/" className="btn btn-primary mt-8">
        Back to the portfolio
      </Link>
    </section>
  );
}
