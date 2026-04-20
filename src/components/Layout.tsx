import { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';
import { motion } from 'motion/react';
import { useLocation } from 'react-router-dom';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const { pathname } = useLocation();

  // Scroll to top on route change
  if (typeof window !== 'undefined') {
    window.scrollTo(0, 0);
  }

  return (
    <div className="flex flex-col min-h-screen font-sans">
      {/* Background Blobs */}
      <div className="blob blob-1 top-24 right-0 w-[400px] h-[400px] bg-brand/10 rounded-full" />
      <div className="blob blob-2 bottom-0 left-24 w-[300px] h-[300px] bg-sky-200/20 rounded-full" />
      
      <Header />
      <motion.main
        key={pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
        className="flex-grow pt-20"
      >
        {children}
      </motion.main>
      <Footer />
    </div>
  );
};

export default Layout;
