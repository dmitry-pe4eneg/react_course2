import { Link } from 'react-router';

export default function AboutPage() {
  return (
    <div className="about">
      <h1>About page</h1>
      <p>
        This task was completed by Dmitry Rozhkov as part of the React JS course at{' '}
        <Link to="https://rs.school/" target="_blank">
          RS School
        </Link>
        .
      </p>
    </div>
  );
}
