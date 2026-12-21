import { BrowserRouter, Route, Routes } from 'react-router';
import ListPage from './pages/ListPage.tsx';
import AboutPage from './pages/AboutPage.tsx';
import CharacterPage from './pages/CharacterPage.tsx';
import NotFoundPage from './pages/NotFoundPage.tsx';
import MainLayout from './layouts/MainLayout.tsx';
import { BASE } from './interfaces.ts';

/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Character Catalog here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
export function App() {
  return (
    <BrowserRouter basename={BASE}>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<ListPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="character/:id" element={<CharacterPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
