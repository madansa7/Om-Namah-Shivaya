
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  onHomeClick: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, onHomeClick }) => {
  return (
    <div className="min-h-screen flex flex-col shiva-gradient text-stone-200">
      <header className="sticky top-0 z-50 bg-stone-950/80 backdrop-blur-md border-b border-stone-800 py-4 px-6 shadow-2xl">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <button 
            onClick={onHomeClick}
            className="flex items-center space-x-3 group"
          >
            <div className="w-10 h-10 bg-stone-800 border border-gold flex items-center justify-center rounded-full group-hover:bg-gold transition-colors duration-300">
              <i className="fa-solid fa-om text-stone-200 group-hover:text-stone-900 text-xl"></i>
            </div>
            <div className="text-left">
              <h1 className="text-2xl font-cinzel font-bold tracking-widest accent-gold leading-none">Om Namah Shivaya</h1>
            </div>
          </button>
          
          <div className="flex items-center space-x-4">
            <i className="fa-solid fa-magnifying-glass text-stone-500 hover:text-gold cursor-pointer transition-colors"></i>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-stone-950 py-12 px-6 border-t border-stone-900">
        <div className="max-w-7xl mx-auto flex flex-col items-center justify-center text-center">
          <h3 className="font-cinzel text-gold mb-6 text-2xl tracking-[0.2em] uppercase">Om Namah Shivaya</h3>
          <div className="flex space-x-6 text-stone-600 mb-4">
            <i className="fa-brands fa-instagram text-2xl hover:text-gold cursor-pointer transition-colors"></i>
            <i className="fa-brands fa-twitter text-2xl hover:text-gold cursor-pointer transition-colors"></i>
            <i className="fa-brands fa-github text-2xl hover:text-gold cursor-pointer transition-colors"></i>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
