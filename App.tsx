
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import ShivaCardDetail from './components/ShivaCardDetail';
import { fetchShivaForm } from './services/geminiService';
import { ShivaForm } from './types';
import { INITIAL_FORMS } from './constants';

const App: React.FC = () => {
  const [selectedForm, setSelectedForm] = useState<ShivaForm | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [curatedData, setCuratedData] = useState<ShivaForm[]>([]);

  useEffect(() => {
    // Load initial curated data
    fetch('./data/avatars.json')
      .then(res => res.json())
      .then(data => setCuratedData(data))
      .catch(err => console.error("Failed to load local avatars database", err));
  }, []);

  const handleFormSelect = async (formName: string) => {
    setLoading(true);
    setError(null);
    
    // 1. Check local curated data first
    const normalizedName = formName.toLowerCase().replace(/\s+/g, '');
    const localForm = curatedData.find(f => 
      f.primary_name.toLowerCase().replace(/\s+/g, '') === normalizedName ||
      f.id === normalizedName
    );

    if (localForm) {
      setSelectedForm(localForm);
      setLoading(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // 2. Fallback to Gemini if not in curated list
    try {
      const form = await fetchShivaForm(formName);
      setSelectedForm(form);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setError("The curator is unable to find specific textual records for this manifestation. Please try another sacred form.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const resetSelection = () => {
    setSelectedForm(null);
    setError(null);
  };

  return (
    <Layout onHomeClick={resetSelection}>
      {!selectedForm ? (
        <div className="relative">
          {/* Hero Section */}
          <div className="relative h-[70vh] flex items-center justify-center overflow-hidden">
             <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #d4af37 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
             
             <div className="text-center z-10 max-w-4xl px-6 animate-in slide-in-from-bottom duration-1000">
                <h2 className="text-stone-500 font-cinzel tracking-[0.5em] uppercase text-sm mb-4">Supreme Consciousness manifested</h2>
                <h1 className="text-6xl md:text-8xl font-cinzel font-bold text-white mb-8 tracking-tighter">
                  Explore the <span className="accent-gold italic">Mahadeva</span>
                </h1>
                <p className="text-stone-400 text-lg md:text-xl font-lora max-w-2xl mx-auto leading-relaxed mb-10">
                  A digital sanctuary archiving the diverse forms of Lord Shiva through the lens of ancient Sanskrit scriptures and scholarly iconography.
                </p>

                <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                  <div className="relative w-full max-w-md">
                    <input 
                      type="text" 
                      placeholder="Seek a specific form (e.g., Rudra, Sharabha)..."
                      className="w-full bg-stone-900/80 border border-stone-800 px-6 py-4 rounded-full text-stone-200 font-lora focus:outline-none focus:border-gold transition-all"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && searchQuery && handleFormSelect(searchQuery)}
                    />
                    <button 
                      onClick={() => searchQuery && handleFormSelect(searchQuery)}
                      className="absolute right-2 top-2 bg-stone-800 hover:bg-gold hover:text-stone-900 w-10 h-10 rounded-full flex items-center justify-center transition-all"
                    >
                      <i className="fa-solid fa-arrow-right"></i>
                    </button>
                  </div>
                  <span className="text-stone-600 font-cinzel text-xs uppercase tracking-widest">or</span>
                  <button 
                    onClick={() => handleFormSelect(INITIAL_FORMS[Math.floor(Math.random() * INITIAL_FORMS.length)])}
                    className="px-8 py-4 bg-transparent border border-stone-700 hover:border-gold hover:text-gold font-cinzel tracking-widest rounded-full transition-all uppercase text-xs"
                  >
                    Random Epiphany
                  </button>
                </div>
             </div>
          </div>

          {/* Featured Manifestations Grid */}
          <div className="max-w-7xl mx-auto px-6 py-24 border-t border-stone-900">
             <div className="flex justify-between items-end mb-12">
               <div>
                  <h3 className="text-stone-500 font-cinzel tracking-widest uppercase text-xs mb-2">The Collection</h3>
                  <h2 className="text-4xl font-cinzel font-bold text-white uppercase">Primary Forms</h2>
               </div>
               <div className="h-px bg-stone-800 flex-grow mx-8 mb-4 hidden md:block"></div>
               <p className="text-stone-500 text-sm max-w-xs text-right italic font-lora">
                 Traditional representations based on the Agamic and Puranic traditions of medieval India.
               </p>
             </div>

             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {curatedData.map((form, idx) => (
                  <button 
                    key={form.id}
                    onClick={() => handleFormSelect(form.primary_name)}
                    className="group relative h-80 bg-stone-900 border border-stone-800 rounded-lg overflow-hidden transition-all hover:border-gold hover:-translate-y-2"
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent z-10"></div>
                    <img 
                      src={form.static_image || `https://picsum.photos/seed/${form.id}/600/800`} 
                      alt={form.primary_name} 
                      className="w-full h-full object-cover opacity-30 grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                    />
                    <div className="absolute bottom-6 left-6 right-6 z-20">
                      <span className="text-[10px] text-stone-500 font-cinzel tracking-widest uppercase block mb-1">Manifestation 0{idx + 1}</span>
                      <h4 className="text-xl font-cinzel font-bold text-white group-hover:text-gold transition-colors">{form.primary_name}</h4>
                      <div className="h-0.5 w-0 group-hover:w-12 bg-gold transition-all duration-500 mt-2"></div>
                    </div>
                  </button>
                ))}
             </div>
          </div>
          
          {loading && (
            <div className="fixed inset-0 z-[100] bg-black/90 flex flex-col items-center justify-center text-center">
              <div className="w-24 h-24 border-b-2 border-gold rounded-full animate-spin mb-8"></div>
              <h2 className="text-3xl font-cinzel font-bold text-white mb-4 animate-pulse uppercase tracking-[0.2em]">Consulting Archives</h2>
              <p className="text-stone-400 font-lora italic">Searching Puranas and Epigraphic Records...</p>
            </div>
          )}

          {error && (
            <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] bg-red-900/80 border border-red-500 px-8 py-4 rounded-lg backdrop-blur-md shadow-2xl flex items-center space-x-4 max-w-md text-sm text-red-100">
               <i className="fa-solid fa-triangle-exclamation"></i>
               <p>{error}</p>
               <button onClick={() => setError(null)} className="text-white hover:text-red-200 font-bold">×</button>
            </div>
          )}
        </div>
      ) : (
        <ShivaCardDetail form={selectedForm} />
      )}
    </Layout>
  );
};

export default App;
