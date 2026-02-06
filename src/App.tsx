import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './lib/ThemeContext';
import { ProgressProvider } from './lib/ProgressContext';
import { AppShell } from './components/layout/AppShell';
import { HomePage } from './pages/HomePage';
import { PracticePage } from './pages/PracticePage';
import { TopicPage } from './pages/TopicPage';

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <ProgressProvider>
          <Routes>
            <Route element={<AppShell />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/practice" element={<PracticePage />} />
              <Route path="/topic/:topicId" element={<TopicPage />} />
            </Route>
          </Routes>
        </ProgressProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
