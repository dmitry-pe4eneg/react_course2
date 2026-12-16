import { BrowserRouter, Route, Routes } from 'react-router';
import List from './pages/List.tsx';
import About from './pages/About.tsx';
import Character from './pages/Character.tsx';
import NotFound from './pages/NotFound.tsx';
import MainLayout from './layouts/MainLayout.tsx';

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
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<List />} />
          <Route path="about" element={<About />} />
          <Route path="character/:id" element={<Character />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
