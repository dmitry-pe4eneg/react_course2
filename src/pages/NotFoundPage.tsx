import { Link } from 'react-router';

export default function NotFoundPage() {
  return (
    <div className="not-found">
      <h1>404: No bugs here, just empty space.</h1>
      <p>
        <Link to="/">Back to Home</Link>.
      </p>
    </div>
  );
}
