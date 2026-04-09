import React from 'react';
import stones from '../data/evolution_stones.json';
import { motion } from 'framer-motion';
import { cn } from '../utils/cn';
import { Sparkles } from 'lucide-react';

export const EvolutionStones = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen"
    >
      <div className="text-center mb-16 relative">
        <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="absolute -top-10 left-1/2 -translate-x-1/2 text-primary/10 font-black text-9xl italic z-0 whitespace-nowrap select-none"
        >
            EVO STONES
        </motion.div>
        
        <div className="relative z-10">
          <div className="flex items-center justify-center gap-2 mb-4">
               <Sparkles className="w-6 h-6 text-primary" />
               <h1 className="text-6xl font-black text-foreground tracking-tighter uppercase italic">
                 Evolution <span className="text-primary">Stones</span>
               </h1>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg font-medium italic">
            "Harness the power of ancient elements. Some Pokémon require these mystical treasures to unlock their true potential."
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {stones.map((stone, index) => (
          <motion.div 
            key={stone.id} 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className={cn(
               "group relative bg-card rounded-[2.5rem] p-8",
               "border border-border",
               "hover:border-primary/50 transition-all duration-500",
               "shadow-xl shadow-foreground/5 hover:shadow-primary/10"
            )}
          >
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
               <span className="text-6xl font-black italic">#{stone.id}</span>
            </div>

            <div className="flex flex-col items-center text-center relative z-10">
              <div className="w-28 h-28 mb-6 p-4 bg-muted rounded-3xl group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500 flex items-center justify-center">
                <img 
                  src={stone.image} 
                  alt={stone.name} 
                  className="w-full h-full object-contain filter drop-shadow-xl" 
                />
              </div>
              
              <h2 className="text-2xl font-black text-foreground mb-4 italic tracking-tight uppercase underline decoration-primary decoration-4 underline-offset-8">
                {stone.name}
              </h2>
              
              <p className="text-muted-foreground text-sm leading-relaxed font-medium italic">
                {stone.effect}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};
