import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, useNavigationType } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { Layout } from '@/components/layout/Layout';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { LoadingFallback } from '@/components/ui/LoadingFallback';
import { SkipToContent } from '@/components/ui/SkipToContent';
import Home from './pages/Home';
import Caso from './pages/Caso';
import NotFound from './pages/NotFound';

const Resume = lazy(() => import('./pages/Resume'));

function Topo() {
  const { pathname, hash } = useLocation();
  const tipo = useNavigationType();
  useEffect(() => {
    if (tipo !== 'POP' && !hash) window.scrollTo(0, 0);
  }, [pathname, hash, tipo]);
  return null;
}

const App = () => (
  <ErrorBoundary>
    <ThemeProvider forcedTheme="light">
      <BrowserRouter>
        <Topo />
        <SkipToContent />
        <Layout>
          <Suspense fallback={<LoadingFallback />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/project/:slug" element={<Caso />} />
              <Route path="/curriculo" element={<Resume />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </Layout>
      </BrowserRouter>
      <Analytics />
    </ThemeProvider>
  </ErrorBoundary>
);

export default App;
