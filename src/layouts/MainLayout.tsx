import { Outlet } from 'react-router';
import { NavBar } from '../components/NavBar.tsx';

export default function MainLayout() {
  return (
    <main className="container">
      <NavBar />
      <Outlet />
    </main>
  );
}
