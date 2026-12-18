import { Link, paths } from '../lib/router';

export function NotFound() {
  return (
    <div className="wrap">
      <div className="crumbs">404</div>
      <h1 className="page-title">Unreconciled.</h1>
      <p className="page-dek">This page doesn’t match anything on the books.</p>
      <Link className="more" to={paths.home}>
        Back to the start <span>→</span>
      </Link>
    </div>
  );
}
