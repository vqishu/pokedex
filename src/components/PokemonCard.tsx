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
      <div className="w-full h-80 rounded-[2.5rem] bg-muted animate-pulse flex flex-col items-center justify-center p-8">
         <div className="w-32 h-32 bg-background/50 rounded-full mb-6"></div>
         <div className="w-2/3 h-6 bg-background/50 rounded-lg mb-3"></div>
         <div className="w-1/2 h-4 bg-background/50 rounded-lg"></div>
      </div>
    );
  }

  const pokemonId = details.id;
  const imageUrl = details.sprites?.other?.['official-artwork']?.front_default || details.sprites?.front_default || '/placeholder.png';
  const isFav = isFavorite(pokemonId);
  const primaryType = details.types?.[0]?.type?.name || 'normal';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
      className="relative group h-full"
    >
      <Link to={`/pokemon/${pokemonId}`} className="block h-full">
        <div className={cn(
            "bg-card rounded-[2.5rem] p-8 h-full flex flex-col items-center relative overflow-hidden transition-all duration-500",
            "border border-border",
            "shadow-xl shadow-foreground/5 hover:shadow-2xl hover:shadow-primary/10"
        )}>
          {/* Background ID Flair */}
          <span className="absolute -top-4 -right-2 text-8xl font-black text-muted transition-colors group-hover:text-primary/5 z-0">
            {String(pokemonId).padStart(3, '0')}
          </span>
          
          <div className="relative z-10 w-full aspect-square mb-6 flex items-center justify-center">
            <div className={cn(
                "absolute inset-0 rounded-full opacity-10 blur-3xl transition-opacity group-hover:opacity-20",
                getTypeColor(primaryType)
            )} />
            <img 
              src={imageUrl} 
              alt={name} 
              className="w-40 h-40 object-contain filter drop-shadow-2xl transition-transform duration-500 group-hover:scale-110"
              loading="lazy"
            />
          </div>

          <div className="relative z-10 flex flex-col items-center flex-grow">
            <p className="text-muted-foreground font-black text-xs uppercase tracking-[0.2em] mb-1">
                #{String(pokemonId).padStart(3, '0')}
            </p>
            <h2 className="text-2xl font-black capitalize text-foreground mb-4 tracking-tight">
              {name}
            </h2>

            <div className="flex gap-2 flex-wrap justify-center mt-auto">
              {details.types?.map((t: any) => (
                <span 
                  key={t.type?.name || 'unknown'} 
                  className={cn(
                    "px-4 py-1.5 rounded-full text-[10px] font-black text-white capitalize shadow-sm tracking-widest",
                    getTypeColor(t.type?.name || 'normal')
                  )}
                >
                  {t.type?.name || 'Unknown'}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Link>
      
      <button 
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          toggleFavorite(pokemonId);
        }}
        className={cn(
            "absolute top-6 right-6 z-20 p-3 rounded-2xl transition-all duration-300",
            "bg-card/80 backdrop-blur-md shadow-lg",
            "hover:scale-110 active:scale-95 border border-border"
        )}
        aria-label="Toggle Favorite"
      >
        <Heart className={cn("w-5 h-5 transition-colors", isFav ? "fill-primary text-primary" : "text-muted-foreground/40 hover:text-primary")} />
      </button>
    </motion.div>
  );
};
