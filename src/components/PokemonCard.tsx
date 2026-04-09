import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { getPokemonDetails } from '../services/pokeApi';
import { cn } from '../utils/cn';
import { useFavorites } from '../context/FavoritesContext';
import { getTypeColor } from '../utils/colors';

interface PokemonCardProps {
  name: string;
  url?: string;
  id?: number;
}

export const PokemonCard: React.FC<PokemonCardProps> = ({ name, url, id }) => {
  const [details, setDetails] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { isFavorite, toggleFavorite } = useFavorites();

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const pokemonId = id || (url && url.split('/').filter(Boolean).pop());
        if (!pokemonId) return;
        const data = await getPokemonDetails(pokemonId);
        setDetails(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id, url]);

  if (loading || !details) {
    return (
      <div className="w-full h-64 rounded-xl bg-white/30 dark:bg-black/30 backdrop-blur-md border border-white/20 dark:border-white/10 p-4 animate-pulse">
         <div className="w-full h-32 bg-slate-200/50 dark:bg-slate-700/50 rounded-lg mb-4"></div>
         <div className="w-2/3 h-6 bg-slate-200/50 dark:bg-slate-700/50 rounded mb-2"></div>
         <div className="w-1/3 h-4 bg-slate-200/50 dark:bg-slate-700/50 rounded"></div>
      </div>
    );
  }

  const pokemonId = details.id;
  const imageUrl = details.sprites?.other?.['official-artwork']?.front_default || details.sprites?.front_default || '/placeholder.png';
  const isFav = isFavorite(pokemonId);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="relative group cursor-pointer h-full"
    >
      <Link to={`/pokemon/${pokemonId}`} className="block h-full">
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg border border-white/30 dark:border-slate-700/50 shadow-lg rounded-2xl p-6 h-full flex flex-col items-center relative overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-slate-300/50 dark:hover:shadow-black/50">
          <span className="absolute top-4 left-4 text-slate-400 dark:text-slate-500 font-bold text-lg z-10">
            #{String(pokemonId).padStart(3, '0')}
          </span>
          
          <div className="w-32 h-32 relative z-10 mb-4 transition-transform duration-300 group-hover:scale-110 flex-shrink-0">
            <img 
              src={imageUrl} 
              alt={name} 
              className="w-full h-full object-contain filter drop-shadow-md"
              loading="lazy"
            />
          </div>

          <h2 className="text-xl font-bold capitalize text-slate-800 dark:text-white mb-3 z-10">
            {name}
          </h2>

          <div className="flex gap-2 z-10 flex-wrap justify-center mt-auto">
            {details.types?.map((t: any) => (
              <span 
                key={t.type?.name || 'unknown'} 
                className={cn(
                  "px-3 py-1 rounded-full text-xs font-semibold text-white capitalize shadow-sm",
                  getTypeColor(t.type?.name || 'normal')
                )}
              >
                {t.type?.name || 'Unknown'}
              </span>
            ))}
          </div>
          
          {/* Subtle background flair based on first type */}
          <div className={cn(
            "absolute -bottom-10 -right-10 w-40 h-40 rounded-full opacity-10 blur-2xl",
            getTypeColor(details.types?.[0]?.type?.name || 'normal')
          )} />
        </div>
      </Link>
      <button 
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          toggleFavorite(pokemonId);
        }}
        className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/50 dark:bg-slate-800/50 hover:bg-white dark:hover:bg-slate-700 transition-colors backdrop-blur-sm shadow-sm"
        aria-label="Toggle Favorite"
      >
        <Heart className={cn("w-5 h-5 transition-colors", isFav ? "fill-red-500 text-red-500" : "text-slate-400 hover:text-red-400")} />
      </button>
    </motion.div>
  );
};
