import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getPokemonDetails, getPokemonSpecies, getEvolutionChain } from '../services/pokeApi';
import { ArrowLeft, Heart, Ruler, Weight, Activity, Shield, Zap, Flame, Info } from 'lucide-react';
import { cn } from '../utils/cn';
import { getTypeColor } from '../utils/colors';
import { useFavorites } from '../context/FavoritesContext';

export const PokemonDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [details, setDetails] = useState<any>(null);
  const [species, setSpecies] = useState<any>(null);
  const [evolutionList, setEvolutionList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const { isFavorite, toggleFavorite } = useFavorites();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(false);
        if (!id) return;
        const detailsData = await getPokemonDetails(id);
        const speciesData = await getPokemonSpecies(id);
        
        setDetails(detailsData);
        setSpecies(speciesData);

        if (speciesData.evolution_chain?.url) {
          try {
            const evoData = await getEvolutionChain(speciesData.evolution_chain.url);
            const evos = [];
            let currentEvo = evoData.chain;
            do {
              try {
                const evoDetails = await getPokemonDetails(currentEvo.species.name);
                evos.push({
                  id: evoDetails.id,
                  name: currentEvo.species.name,
                  image: evoDetails.sprites?.other?.['official-artwork']?.front_default || evoDetails.sprites?.front_default || '/placeholder.png'
                });
              } catch (e) {
                console.error("Evolution array fetch failed", e);
              }
              currentEvo = currentEvo.evolves_to[0];
            } while (currentEvo && currentEvo.hasOwnProperty('evolves_to'));
            setEvolutionList(evos);
          } catch(e) {
            console.error(e);
          }
        }
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading || (!details && !error)) {
    return (
      <div className="min-h-screen pt-24 px-4 flex flex-col items-center justify-center">
        <Loader2 className="w-12 h-12 animate-spin text-red-500 mb-4" />
        <div className="animate-pulse space-y-4 w-full max-w-md">
           <div className="h-8 bg-slate-200 dark:bg-slate-800 rounded-xl w-3/4 mx-auto"></div>
           <div className="h-64 bg-slate-200 dark:bg-slate-800 rounded-3xl"></div>
        </div>
      </div>
    );
  }

  if (error || !details || !species) {
    return (
      <div className="min-h-screen pt-32 px-4 flex flex-col items-center justify-start text-center">
        <div className="w-48 h-48 mb-8 opacity-50 grayscale flex items-center justify-center bg-slate-200 dark:bg-slate-800 rounded-full shadow-inner">
           <Activity className="w-24 h-24 text-slate-400" />
        </div>
        <h2 className="text-4xl font-black text-slate-800 dark:text-white mb-4 uppercase italic tracking-tighter">Pokémon Not Found</h2>
        <p className="text-slate-600 dark:text-slate-400 mb-8 max-w-md mx-auto font-medium">This entry doesn't exist in our database. Maybe it's a new undiscovered species?</p>
        <button onClick={() => navigate(-1)} className="px-8 py-4 bg-red-500 hover:bg-red-600 text-white font-black rounded-2xl shadow-xl shadow-red-500/30 transition-all flex items-center justify-center transform hover:-translate-y-1 uppercase tracking-widest text-sm">
          <ArrowLeft className="w-5 h-5 mr-3" /> Get Back to Safety
        </button>
      </div>
    );
  }

  const primaryType = details.types?.[0]?.type?.name || 'normal';
  const isFav = isFavorite(details.id);
  const imageUrl = details.sprites?.other?.['official-artwork']?.front_default || details.sprites?.front_default || '/placeholder.png';
  const flavorText = species.flavor_text_entries?.find((f: any) => f.language?.name === 'en')?.flavor_text?.replace(/\r?\n|\r/g, ' ') || 'No description available.';

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="min-h-screen pb-20 relative overflow-hidden"
    >
      {/* Dynamic Background */}
      <div className={cn(
        "absolute top-0 left-0 right-0 h-[70vh] opacity-10 blur-[120px] -z-10 transition-colors duration-1000",
        getTypeColor(primaryType)
      )} />
      
      <div className="relative z-10 pt-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <button onClick={() => navigate(-1)} className="group flex items-center text-muted-foreground hover:text-primary font-black uppercase text-xs tracking-widest mb-10 transition-all">
          <div className="p-2 mr-3 rounded-xl bg-card border border-border shadow-sm group-hover:bg-primary group-hover:text-primary-foreground transition-all">
            <ArrowLeft className="w-4 h-4" />
          </div>
          Exit Link
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Visual Profile */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full aspect-square mb-10 group">
                <motion.div
                  initial={{ rotate: -10, scale: 0.8 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ type: "spring", stiffness: 100 }}
                  className="w-full h-full glass rounded-[4rem] shadow-2xl relative overflow-hidden flex items-center justify-center"
                >
                    <div className={cn("absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity", getTypeColor(primaryType))} />
                    <img src={imageUrl} alt={details.name} className="relative z-10 w-4/5 h-4/5 object-contain filter drop-shadow-[0_20px_40px_rgba(0,0,0,0.3)] group-hover:scale-110 transition-transform duration-700" />
                </motion.div>
                
                {/* ID Badge */}
                <div className="absolute -top-4 -left-4 bg-foreground text-background px-6 py-2 rounded-2xl font-black text-xl shadow-xl z-20">
                    #{String(details.id).padStart(3, '0')}
                </div>
            </div>
            
            <div className="flex gap-4 mb-8">
              {details.types?.map((t: any) => (
                <span key={t.type?.name || 'unknown'} className={cn("px-6 py-2 rounded-2xl text-xs font-black text-white shadow-xl uppercase tracking-[0.2em] transition-transform hover:scale-110 cursor-default", getTypeColor(t.type?.name || 'normal'))}>
                  {t.type?.name || 'Unknown'}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4 w-full">
              <div className="flex flex-col items-center bg-card/50 p-6 rounded-[2rem] border border-border/50 shadow-xl">
                 <Weight className="w-6 h-6 mb-2 text-muted-foreground" />
                 <span className="text-xl font-black text-foreground">{details.weight / 10} <small className="text-xs opacity-50">KG</small></span>
                 <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mt-1">Weight</span>
              </div>
              <div className="flex flex-col items-center bg-card/50 p-6 rounded-[2rem] border border-border/50 shadow-xl">
                 <Ruler className="w-6 h-6 mb-2 text-muted-foreground" />
                 <span className="text-xl font-black text-foreground">{details.height / 10} <small className="text-xs opacity-50">M</small></span>
                 <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mt-1">Height</span>
              </div>
            </div>
          </div>

          {/* Stats and Info */}
          <div className="lg:col-span-7 flex flex-col pt-4">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-6xl font-black capitalize text-foreground tracking-tighter italic">{details.name}</h1>
              <button 
                onClick={(e) => { e.preventDefault(); toggleFavorite(details.id); }}
                className={cn(
                    "p-4 rounded-2xl transition-all shadow-xl hover:scale-110",
                    isFav ? "bg-primary text-primary-foreground shadow-primary/30" : "bg-card text-muted-foreground border border-border"
                )}
              >
                <Heart className={cn("w-6 h-6", isFav && "fill-current")} />
              </button>
            </div>
            
            <div className="relative mb-10">
                <p className="text-xl text-foreground font-medium leading-relaxed bg-card/30 p-8 rounded-[2rem] border border-border/50 italic">
                  "{flavorText}"
                </p>
                <div className="absolute -top-3 -left-3 bg-primary p-2 rounded-lg shadow-lg">
                    <Info className="w-4 h-4 text-primary-foreground" />
                </div>
            </div>

            <div className="bg-card/80 rounded-[2.5rem] p-8 shadow-2xl border border-border overflow-hidden relative">
               <div className={cn("absolute top-0 right-0 w-32 h-32 opacity-5 -z-0", getTypeColor(primaryType))} />
               <h3 className="text-2xl font-black mb-8 flex items-center text-foreground uppercase tracking-tighter italic">
                 <Activity className="w-6 h-6 mr-3 text-primary" /> Battle Statistics
               </h3>
               <div className="space-y-6 relative z-10">
                 {details.stats?.map((s: any) => {
                   const maxVal = 255;
                   const percent = Math.min(100, Math.round((s.base_stat / maxVal) * 100));
                   let colorClass = "bg-green-500 shadow-green-500/30";
                   if (s.base_stat < 50) colorClass = "bg-red-500 shadow-red-500/30";
                   else if (s.base_stat < 85) colorClass = "bg-yellow-500 shadow-yellow-500/30";
                   else if (s.base_stat > 120) colorClass = "bg-blue-500 shadow-blue-500/30";
                   
                   const statNameMap: Record<string, string> = {
                     'hp': 'HP', 'attack': 'Attack', 'defense': 'Defense',
                     'special-attack': 'Sp. Atk', 'special-defense': 'Sp. Def', 'speed': 'Speed'
                   };

                   return (
                     <div key={s.stat.name} className="flex flex-col">
                       <div className="flex justify-between items-end mb-2">
                            <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">{statNameMap[s.stat.name] || s.stat.name}</span>
                            <span className="font-black text-foreground text-lg leading-none">{s.base_stat}</span>
                       </div>
                       <div className="h-3 bg-muted rounded-full overflow-hidden shadow-inner flex">
                         <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${percent}%` }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className={cn("h-full rounded-full shadow-lg transition-all", colorClass)} 
                         />
                       </div>
                     </div>
                   );
                 })}
               </div>
            </div>
            
            <div className="mt-10">
               <h3 className="text-xl font-black mb-6 text-foreground uppercase tracking-tighter italic">Unique Abilities</h3>
               <div className="flex gap-4 flex-wrap">
                  {details.abilities?.map((a: any) => (
                    <div key={a.ability.name} className="group px-6 py-4 bg-card border border-border shadow-lg hover:border-primary transition-all cursor-default">
                      <div className="w-2 h-2 rounded-full bg-primary mr-4 group-hover:scale-150 transition-transform" />
                      <span className="font-black capitalize text-foreground tracking-tight">
                        {a.ability.name.replace('-', ' ')}
                      </span>
                      {a.is_hidden && <span className="ml-3 text-[10px] bg-muted px-2 py-0.5 rounded-lg text-muted-foreground font-black uppercase">Hidden</span>}
                    </div>
                  ))}
               </div>
            </div>
          </div>
        </div>

        {/* Evolution Chain */}
        {evolutionList.length > 1 && (
          <div className="mt-20">
            <h3 className="text-3xl font-black mb-12 text-center text-foreground uppercase tracking-tighter italic">Evolution Lineage</h3>
            <div className="flex flex-col md:flex-row items-center justify-center gap-10">
              {evolutionList.map((evo, index) => (
                <React.Fragment key={evo.id}>
                  <Link to={`/pokemon/${evo.id}`} className="group flex flex-col items-center">
                    <div className="w-32 h-32 sm:w-44 sm:h-44 rounded-full bg-card shadow-2xl p-6 border-4 border-border transition-all group-hover:border-primary group-hover:scale-110 flex items-center justify-center relative">
                       <div className="absolute inset-4 rounded-full bg-muted -z-1" />
                       <img src={evo.image} alt={evo.name} className="max-w-full max-h-full object-contain filter drop-shadow-xl group-hover:rotate-12 transition-transform" />
                    </div>
                    <span className="mt-6 font-black capitalize text-lg text-foreground group-hover:text-primary transition-colors tracking-tight">
                      {evo.name}
                    </span>
                    <span className="text-[10px] font-black text-muted-foreground block mt-1 uppercase tracking-widest">#{String(evo.id).padStart(3, '0')}</span>
                  </Link>
                  {index < evolutionList.length - 1 && (
                    <div className="hidden md:flex flex-col items-center opacity-20">
                       <ArrowLeft className="w-10 h-10 text-slate-400 rotate-180" />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

const Loader2 = ({ className }: { className?: string }) => (
    <Activity className={className} />
);
