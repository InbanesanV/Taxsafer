import { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import { ScrollProgress, BackToTop, WhatsAppFloat } from './components/FloatingElements';

// Lazy-loaded pages for performance
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const ServiceDetails = lazy(() => import('./pages/ServiceDetails'));
const Contact = lazy(() => import('./pages/Contact'));
const FAQ = lazy(() => import('./pages/FAQ'));
const Blog = lazy(() => import('./pages/Blog'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Terms = lazy(() => import('./pages/Terms'));
const NotFound = lazy(() => import('./pages/NotFound'));

// Loading skeleton for page transitions
const PageLoader = () => (
  <div className="min-h-screen bg-background dark:bg-dark flex items-center justify-center">
    <div className="flex flex-col items-center gap-4">
      <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
      <p className="text-sm text-textgray dark:text-gray-400 font-medium">Loading...</p>
    </div>
  </div>
);

// Layout wrapper
const Layout = ({ children }) => (
  <div className="min-h-screen flex flex-col bg-background dark:bg-dark transition-colors duration-300">
    <Navbar />
    <main className="flex-1">
      {children}
    </main>
    <Footer />
  </div>
);

function App() {
  return (
    <ThemeProvider>
      <Router>
        <ScrollToTop />
        <ScrollProgress />
        <BackToTop />
        <WhatsAppFloat />

        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={
              <Layout>
                <Home />
              </Layout>
            } />
            <Route path="/about" element={
              <Layout>
                <About />
              </Layout>
            } />
            <Route path="/services" element={
              <Layout>
                <Services />
              </Layout>
            } />
            <Route path="/services/:slug" element={
              <Layout>
                <ServiceDetails />
              </Layout>
            } />
            <Route path="/contact" element={
              <Layout>
                <Contact />
              </Layout>
            } />
            <Route path="/faq" element={
              <Layout>
                <FAQ />
              </Layout>
            } />
            <Route path="/blog" element={
              <Layout>
                <Blog />
              </Layout>
            } />
            <Route path="/blog/:slug" element={
              <Layout>
                <Blog />
              </Layout>
            } />
            <Route path="/privacy-policy" element={
              <Layout>
                <Privacy />
              </Layout>
            } />
            <Route path="/terms" element={
              <Layout>
                <Terms />
              </Layout>
            } />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </Router>
    </ThemeProvider>
  );
}

export default App;
