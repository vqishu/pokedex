import React from 'react';
import pokeballs from '../data/pokeballs.json';
import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

export const Pokeballs = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen"
    >
      <div className="text-center mb-16">
        <h1 className="text-5xl font-black text-foreground mb-6 tracking-tight">
          Poké<span className="text-primary">balls</span>
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg font-medium">
          Master the art of capture. Explore the complete collection of Poké Balls used by trainers across all regions.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {pokeballs.map((ball: any, index: number) => (
          <motion.div 
            key={ball.id} 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className={cn(
               "group relative bg-card rounded-[2rem] p-8",
               "border border-border",
               "hover:border-primary/50 transition-all duration-500",
               "shadow-xl shadow-foreground/5 hover:shadow-primary/10"
            )}
          >
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
               <span className="text-6xl font-black italic">#{ball.id}</span>
            </div>

            <div className="flex flex-col items-center text-center relative z-10">
              <div className="w-28 h-28 mb-6 p-4 bg-muted rounded-3xl group-hover:scale-110 transition-transform duration-500">
                <img 
                  src={ball.image} 
                  alt={ball.name} 
                  className="w-full h-full object-contain filter drop-shadow-xl" 
                  style={{imageRendering: "pixelated"}} 
                />
              </div>
              
              <h2 className="text-2xl font-black text-foreground mb-2">{ball.name}</h2>
              
              <div className="mb-4">
                <span className={cn(
                  "px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm",
                  ball.type === 'Standard' ? "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400" :
                  ball.type === 'Ultimate' ? "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400" :
                  ball.type === 'Apricorn' ? "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400" :
                  "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
                )}>
                  {ball.type}
                </span>
              </div>
              
              <p className="text-muted-foreground text-sm leading-relaxed font-medium">
                {ball.effect}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};
