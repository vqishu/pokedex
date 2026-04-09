import React from 'react';
import { PokemonCard } from '../components/PokemonCard';
import { useFavorites } from '../context/FavoritesContext';
import { motion } from 'framer-motion';

export const Favorites = () => {
  const { favorites } = useFavorites();

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen"
    >
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
          Your Favorite Pokémon
        </h1>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          A collection of the Pokémon you love the most.
        </p>
      </div>

      {favorites.length === 0 ? (
        <div className="text-center py-20 text-slate-500 dark:text-slate-400 text-xl font-medium">
          You haven't added any favorites yet!
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {favorites.map((id) => (
            <PokemonCard key={id} name="Loading..." id={id} />
          ))}
        </div>
      )}
    </motion.div>
  );
};
