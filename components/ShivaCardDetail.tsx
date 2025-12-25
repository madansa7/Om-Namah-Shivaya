
import React, { useState, useEffect } from 'react';
import { ShivaForm } from '../types';
import { generateFormImage } from '../services/geminiService';

interface ShivaCardDetailProps {
  form: ShivaForm;
}

const ShivaCardDetail: React.FC<ShivaCardDetailProps> = ({ form }) => {
  const [imageUrl, setImageUrl] = useState<string | null>(form.static_image || null);
  const [loadingImage, setLoadingImage] = useState(false);

  useEffect(() => {
    // Only call the API if no static image is provided
    if (form.static_image) {
      setImageUrl(form.static_image);
      return;
    }

    const loadImage = async () => {
      setLoadingImage(true);
      try {
        const url = await generateFormImage(form.image_prompt);
        setImageUrl(url);
      } catch (err) {
        console.error("Image gen failed", err);
      } finally {
        setLoadingImage(false);
      }
    };
    loadImage();
  }, [form]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 animate-in fade-in duration-700">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left: Image and Key Info */}
        <div className="lg:col-span-5">
          <div className="relative aspect-square bg-stone-900 border border-stone-800 rounded-lg overflow-hidden shadow-2xl group">
            {loadingImage ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center space-y-4">
                <div className="w-12 h-12 border-4 border-stone-800 border-t-gold rounded-full animate-spin"></div>
                <p className="font-cinzel text-stone-500 text-xs tracking-widest">Manifesting Form...</p>
              </div>
            ) : imageUrl ? (
              <img src={imageUrl} alt={form.primary_name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-stone-700">
                <i className="fa-solid fa-image text-6xl"></i>
              </div>
            )}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
               <h2 className="text-3xl font-cinzel font-bold text-white mb-1 uppercase tracking-tighter">{form.primary_name}</h2>
               <p className="text-xl font-devanagari text-gold">{form.sanskrit_name}</p>
            </div>
          </div>

          <div className="mt-8 space-y-6">
            <div className="bg-stone-900/50 p-6 border-l-2 border-gold rounded-r-lg">
              <h4 className="text-xs uppercase tracking-widest text-stone-500 mb-2 font-cinzel">Title</h4>
              <p className="text-lg font-lora italic text-stone-200">{form.short_title}</p>
            </div>

            <div className="bg-stone-900/50 p-6 border-l-2 border-gold rounded-r-lg">
              <h4 className="text-xs uppercase tracking-widest text-stone-500 mb-2 font-cinzel">Philosophical Meaning</h4>
              <p className="text-sm leading-relaxed text-stone-300">{form.meaning}</p>
            </div>

            <div className="bg-stone-900/50 p-6 border-l-2 border-gold rounded-r-lg">
              <h4 className="text-xs uppercase tracking-widest text-stone-500 mb-4 font-cinzel">Sacred Literature</h4>
              <div className="space-y-3">
                {form.canonical_sources.map((src, i) => (
                  <div key={i} className="flex items-start space-x-3 text-xs">
                    <i className="fa-solid fa-scroll text-stone-600 mt-1"></i>
                    <a href={src.url} target="_blank" rel="noopener noreferrer" className="text-stone-400 hover:text-gold underline decoration-stone-700 underline-offset-4">
                      {src.citation_text}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Narrative and Details */}
        <div className="lg:col-span-7 space-y-12">
          <section>
            <div className="mb-6">
              <h3 className="text-xs uppercase tracking-[0.3em] text-stone-500 mb-3 font-cinzel">Summary</h3>
              <p className="text-gold font-lora italic text-xl leading-relaxed border-l-4 border-gold/30 pl-6 py-2 bg-stone-900/20">
                "{form.teaser}"
              </p>
            </div>
            <h3 className="text-2xl font-cinzel text-gold mb-6 border-b border-stone-800 pb-2">The Divine Narrative</h3>
            <p className="text-stone-300 text-lg leading-relaxed first-letter:text-6xl first-letter:font-cinzel first-letter:text-gold first-letter:mr-3 first-letter:float-left">
              {form.story_summary}
            </p>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-stone-900/30 p-8 rounded-xl border border-stone-800/50">
              <h3 className="text-xl font-cinzel text-gold mb-4 flex items-center">
                <i className="fa-solid fa-gem text-sm mr-3"></i>
                Iconography
              </h3>
              <div className="prose prose-invert prose-sm text-stone-400 font-lora">
                <div dangerouslySetInnerHTML={{ __html: form.iconography.replace(/- /g, '• ').replace(/\n/g, '<br/>') }} />
              </div>
            </div>

            <div className="bg-stone-900/30 p-8 rounded-xl border border-stone-800/50">
              <h3 className="text-xl font-cinzel text-gold mb-4 flex items-center">
                <i className="fa-solid fa-landmark text-sm mr-3"></i>
                Sacred Sites
              </h3>
              <ul className="space-y-3 text-sm text-stone-400">
                {form.temples_and_images.map((t, i) => (
                  <li key={i} className="flex items-center">
                    <span className="w-1.5 h-1.5 bg-amber-900 rounded-full mr-3"></span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section>
             <h3 className="text-xl font-cinzel text-gold mb-4 flex items-center">
                <i className="fa-solid fa-clock text-sm mr-3"></i>
                Historical Context
              </h3>
              <p className="text-sm text-stone-400 italic leading-relaxed bg-stone-900/50 p-6 rounded-lg border border-stone-800">
                {form.chronology_context}
              </p>
          </section>

          <section className="flex flex-wrap gap-2">
            {form.tags.map(tag => (
              <span key={tag} className="text-[10px] font-cinzel tracking-widest uppercase px-3 py-1 bg-stone-800 text-stone-500 rounded border border-stone-700 hover:border-gold hover:text-stone-300 transition-colors">
                #{tag}
              </span>
            ))}
          </section>

          <section className="border-t border-stone-800 pt-8">
            <h4 className="text-xs uppercase tracking-[0.2em] text-stone-600 mb-4 font-cinzel">Scholarly References</h4>
            <div className="flex flex-wrap gap-4">
              {form.citations.map((url, i) => (
                <a key={i} href={url} target="_blank" rel="noopener noreferrer" className="text-[10px] text-stone-500 hover:text-gold break-all">
                  [{i + 1}] {url.length > 50 ? url.substring(0, 50) + '...' : url}
                </a>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ShivaCardDetail;
