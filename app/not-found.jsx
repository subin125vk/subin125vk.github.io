import Link from 'next/link';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <div className="wrap project">
      <header>
        <h1>Page not found</h1>
        <p className="role">This address does not match any page.</p>
        <Link className="button" href="/">Go to the home page</Link>
      </header>
    </div>
  );
}
