import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { I18nProvider } from './i18n/I18nContext.tsx';
import { Layout } from './components/layout/Layout.tsx';
import { Home } from './pages/Home.tsx';
import { Studio } from './pages/Studio.tsx';
import { Projects } from './pages/Projects.tsx';
import { ProjectDetails } from './pages/ProjectDetails.tsx';
import { Services } from './pages/Services.tsx';
import { Process } from './pages/Process.tsx';
import { Contact } from './pages/Contact.tsx';
import { Admin } from './pages/Admin.tsx';
import { NotFound } from './pages/NotFound.tsx';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <I18nProvider>
        <BrowserRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/studio" element={<Studio />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:slug" element={<ProjectDetails />} />
              <Route path="/services" element={<Services />} />
              <Route path="/process" element={<Process />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </I18nProvider>
    </MotionConfig>
  );
}
export default App;
