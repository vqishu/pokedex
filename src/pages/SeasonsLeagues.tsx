import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../utils/cn';
import { Map, Trophy, Tv, Globe } from 'lucide-react';

const animeSeasons = [
  { id: 1, name: "Indigo League", region: "Kanto", episodes: "1-82", description: "The beginning of Ash's journey with Pikachu through the Kanto region." },
  { id: 2, name: "Orange Islands", region: "Orange Archipelago", episodes: "83-118", description: "Ash competes in the Orange League and meets Lapras and Snorlax." },
  { id: 3, name: "The Johto Journeys", region: "Johto", episodes: "119-276", description: "Exploration of the Johto region, featuring the Silver Conference." },
  { id: 4, name: "Advanced Generation", region: "Hoenn", episodes: "277-468", description: "Ash travels to Hoenn with May, Max, and Brock." },
  { id: 5, name: "Diamond and Pearl", region: "Sinnoh", episodes: "469-659", description: "The journey through Sinnoh alongside Dawn and Brock." },
  { id: 6, name: "Black & White", region: "Unova", episodes: "660-801", description: "A new beginning in the Unova region with Iris and Cilan." },
  { id: 7, name: "XY / XYZ", region: "Kalos", episodes: "802-941", description: "Ash explores Kalos, masters Mega Evolution, and meets Serena." },
  { id: 8, name: "Sun & Moon", region: "Alola", episodes: "942-1087", description: "Ash attends school in Alola and wins the region's first League." },
  { id: 9, name: "Journeys", region: "World", episodes: "1088-1234", description: "Ash and Goh travel the entire world, leading to the Masters Eight." }
];

const majorLeagues = [
  { name: "Indigo Plateau", region: "Kanto", winner: "Ritchie (Top 8 for Ash)", icon: "🏆" },
  { name: "Silver Conference", region: "Johto", winner: "Harrison (Top 8 for Ash)", icon: "🏅" },
  { name: "Ever Grande City", region: "Hoenn", winner: "Tyson (Top 8 for Ash)", icon: "🏔️" },
  { name: "Lily of the Valley", region: "Sinnoh", winner: "Tobias (Top 4 for Ash)", icon: "🌸" },
  { name: "Vertress Conference", region: "Unova", winner: "Cameron (Top 8 for Ash)", icon: "🏙️" },
  { name: "Lumiose Conference", region: "Kalos", winner: "Alain (Runner-up for Ash)", icon: "🗼" },
  { name: "Manalo Conference", region: "Alola", winner: "Ash Ketchum (Champion)", icon: "🏝️" },
  { name: "Masters Eight", region: "World", winner: "Ash Ketchum (World Monarch)", icon: "🌍" }
];

export const SeasonsLeagues = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen"
    >
      <div className="text-center mb-16">
        <h1 className="text-5xl font-black text-foreground mb-6 tracking-tight">
          Seasons & <span className="text-primary">Leagues</span>
        </h1>
        <p className="text-muted-foreground max-w-3xl mx-auto text-lg font-medium">
          Relive the legend. Journey through decades of Pokémon history, from the first step in Pallet Town to the crowning of the World Monarch.
        </p>
      </div>

      {/* Major Leagues Section */}
      <section className="mb-20">
        <div className="flex items-center gap-3 mb-10 justify-center">
            <Trophy className="text-primary w-8 h-8" />
            <h2 className="text-3xl font-black text-foreground uppercase tracking-tighter">Regional Leagues</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {majorLeagues.map((league, idx) => (
            <motion.div
              key={league.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-card p-6 rounded-3xl border border-border shadow-lg group hover:border-primary transition-all cursor-default"
            >
              <div className="text-4xl mb-4 group-hover:scale-125 transition-transform duration-300">{league.icon}</div>
              <h3 className="text-xl font-black text-foreground mb-1">{league.name}</h3>
              <p className="text-primary text-xs font-black uppercase tracking-widest mb-3">{league.region}</p>
              <div className="pt-3 border-t border-border/50">
                <p className="text-muted-foreground text-xs font-bold leading-tight">Winner: <span className="text-foreground">{league.winner}</span></p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Seasons Timeline Section */}
      <section>
        <div className="flex items-center gap-3 mb-10 justify-center">
            <Tv className="text-primary w-8 h-8" />
            <h2 className="text-3xl font-black text-foreground uppercase tracking-tighter">Anime Eras</h2>
        </div>
        <div className="space-y-6">
            {animeSeasons.map((season, idx) => (
                <motion.div 
                    key={season.name}
                    initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + idx * 0.1 }}
                    className="group relative flex flex-col md:flex-row gap-6 p-8 bg-card/30 rounded-[2.5rem] border border-border hover:bg-card transition-all"
                >
                    <div className="flex-shrink-0 flex items-center justify-center w-20 h-20 bg-primary text-primary-foreground rounded-3xl font-black text-2xl shadow-lg shadow-primary/30">
                        {season.id}
                    </div>
                    <div className="flex-grow">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-3">
                            <h3 className="text-2xl font-black text-foreground">{season.name}</h3>
                            <div className="flex gap-2">
                                <span className="px-3 py-1 bg-muted text-muted-foreground rounded-full text-[10px] font-black uppercase tracking-widest">
                                    {season.region}
                                </span>
                                <span className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-[10px] font-black uppercase tracking-widest">
                                    EPS: {season.episodes}
                                </span>
                            </div>
                        </div>
                        <p className="text-muted-foreground font-medium leading-relaxed max-w-4xl">
                            {season.description}
                        </p>
                    </div>
                    <div className="hidden lg:flex items-center text-muted">
                        <Globe className="w-16 h-16 opacity-20" />
                    </div>
                </motion.div>
            ))}
        </div>
      </section>
    </motion.div>
  );
};
