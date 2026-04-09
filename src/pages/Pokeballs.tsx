import React from 'react';
import pokeballs from '../data/pokeballs.json';
import { motion } from 'framer-motion';

export const Pokeballs = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen"
    >
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
          Pokéballs
        </h1>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Essential items for a Pokémon Trainer. Learn about the different types of Poké Balls.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {pokeballs.map((ball: any, index: number) => (
          <motion.div 
            key={ball.id} 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg border border-white/30 dark:border-slate-700/50 shadow-lg rounded-2xl p-6 flex flex-col items-center hover:-translate-y-2 transition-transform duration-300"
          >
            <div className="w-24 h-24 mb-4">
              <img src={ball.image} alt={ball.name} className="w-full h-full object-contain filter drop-shadow-md" style={{imageRendering: "pixelated"}} />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">{ball.name}</h2>
            <span className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-full text-xs font-semibold mb-4">
              {ball.type}
            </span>
            <p className="text-slate-600 dark:text-slate-400 text-center text-sm leading-relaxed">
              {ball.effect}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};
