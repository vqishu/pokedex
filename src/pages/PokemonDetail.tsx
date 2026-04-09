import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getPokemonDetails, getPokemonSpecies, getEvolutionChain } from '../services/pokeApi';
import { ArrowLeft, Heart, Ruler, Weight, Activity } from 'lucide-react';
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

        // Fetch Evolution Chain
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
      <div className="min-h-screen pt-24 px-4 flex justify-center">
        <div className="animate-pulse flex flex-col items-center">
          <div className="w-64 h-64 bg-slate-200 dark:bg-slate-700 rounded-full mb-8"></div>
          <div className="w-48 h-8 bg-slate-200 dark:bg-slate-700 rounded mb-4"></div>
          <div className="w-96 h-64 bg-slate-200 dark:bg-slate-700 rounded-3xl"></div>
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
        <h2 className="text-4xl font-black text-slate-800 dark:text-white mb-4">Pokémon Not Found</h2>
        <p className="text-slate-600 dark:text-slate-400 mb-8 max-w-md mx-auto">We couldn't find any data for this Pokémon. It might be an invalid ID or name.</p>
        <button onClick={() => navigate(-1)} className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl shadow-lg shadow-red-500/30 transition-all flex items-center justify-center transform hover:-translate-y-1">
          <ArrowLeft className="w-5 h-5 mr-2" /> Go Back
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
      className="min-h-screen pb-12 transition-colors duration-500"
    >
      <div className={cn("absolute inset-0 h-[60vh] opacity-20 dark:opacity-30 mix-blend-multiply dark:mix-blend-lighten transition-colors duration-700 z-0", getTypeColor(primaryType))} />
      
      <div className="relative z-10 pt-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <button onClick={() => navigate(-1)} className="flex items-center text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white mb-6 transition-colors">
          <ArrowLeft className="w-5 h-5 mr-2" /> Back
        </button>

        <div className="flex flex-col md:flex-row gap-12 items-center md:items-start mb-12">
          {/* Header & Image */}
          <div className="w-full md:w-1/2 flex flex-col items-center">
            <div className="relative w-full max-w-xs aspect-square mb-6">
               <motion.div
                 initial={{ scale: 0.8, rotate: -10 }}
                 animate={{ scale: 1, rotate: 0 }}
                 transition={{ type: "spring", stiffness: 100 }}
                 className="absolute inset-0 rounded-full blur-3xl opacity-30 dark:opacity-20"
                 style={{ backgroundColor: `var(--tw-color-${primaryType}-500, #cbd5e1)` }}
               />
               <img src={imageUrl} alt={details.name} className="relative z-10 w-full h-full object-contain filter drop-shadow-2xl" />
            </div>
            
            <div className="flex gap-4 mb-6">
              {details.types?.map((t: any) => (
                <span key={t.type?.name || 'unknown'} className={cn("px-4 py-1.5 rounded-full text-sm font-semibold text-white shadow-md capitalize", getTypeColor(t.type?.name || 'normal'))}>
                  {t.type?.name || 'Unknown'}
                </span>
              ))}
            </div>
            <div className="flex gap-6 text-slate-600 dark:text-slate-300">
              <div className="flex flex-col items-center bg-white/50 dark:bg-slate-800/50 p-3 rounded-2xl backdrop-blur-sm min-w-[100px]">
                 <Weight className="w-5 h-5 mb-1 opacity-70" />
                 <span className="font-bold">{details.weight / 10} kg</span>
                 <span className="text-xs opacity-70">Weight</span>
              </div>
              <div className="flex flex-col items-center bg-white/50 dark:bg-slate-800/50 p-3 rounded-2xl backdrop-blur-sm min-w-[100px]">
                 <Ruler className="w-5 h-5 mb-1 opacity-70" />
                 <span className="font-bold">{details.height / 10} m</span>
                 <span className="text-xs opacity-70">Height</span>
              </div>
            </div>
          </div>

          {/* Details & Stats */}
          <div className="w-full md:w-1/2 flex flex-col pt-4">
            <div className="flex justify-between items-start mb-2">
              <div>
                <p className="text-xl font-bold text-slate-400 dark:text-slate-500">#{String(details.id).padStart(3, '0')}</p>
                <h1 className="text-5xl font-black capitalize text-slate-900 dark:text-white mt-1">{details.name}</h1>
              </div>
              <button 
                onClick={(e) => { e.preventDefault(); toggleFavorite(details.id); }}
                className="p-3 rounded-full bg-white/80 dark:bg-slate-800/80 hover:bg-white dark:hover:bg-slate-700 shadow-sm transition-all transform hover:scale-110"
              >
                <Heart className={cn("w-6 h-6", isFav ? "fill-red-500 text-red-500" : "text-slate-400")} />
              </button>
            </div>
            
            <p className="text-lg text-slate-700 dark:text-slate-300 mt-6 mb-8 leading-relaxed">
              {flavorText}
            </p>

            <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-3xl p-6 shadow-xl shadow-slate-200/50 dark:shadow-slate-900/50 border border-white/50 dark:border-slate-700/50">
               <h3 className="text-xl font-bold mb-4 flex items-center text-slate-800 dark:text-white">
                 <Activity className="w-5 h-5 mr-2" /> Base Stats
               </h3>
               <div className="space-y-4">
                 {details.stats?.map((s: any) => {
                   const maxVal = 255;
                   const percent = Math.min(100, Math.round((s.base_stat / maxVal) * 100));
                   let colorClass = "bg-green-500";
                   if (s.base_stat < 50) colorClass = "bg-red-500";
                   else if (s.base_stat < 80) colorClass = "bg-yellow-500";
                   else if (s.base_stat > 110) colorClass = "bg-blue-500";
                   
                   const statNameMap: Record<string, string> = {
                     'hp': 'HP', 'attack': 'ATK', 'defense': 'DEF',
                     'special-attack': 'Sp.A', 'special-defense': 'Sp.D', 'speed': 'SPD'
                   };

                   return (
                     <div key={s.stat.name} className="flex items-center">
                       <span className="w-12 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">{statNameMap[s.stat.name] || s.stat.name}</span>
                       <span className="w-8 text-sm font-bold text-slate-700 dark:text-slate-200 text-right mr-3">{s.base_stat}</span>
                       <div className="flex-1 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                         <div className={cn("h-full rounded-full transition-all duration-1000 ease-out", colorClass)} style={{ width: `${percent}%` }} />
                       </div>
                     </div>
                   );
                 })}
               </div>
            </div>
            
            <div className="mt-8">
               <h3 className="text-xl font-bold mb-4 text-slate-800 dark:text-white">Abilities</h3>
               <div className="flex gap-3 flex-wrap">
                  {details.abilities?.map((a: any) => (
                    <span key={a.ability.name} className="px-4 py-2 bg-white/60 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold capitalize text-slate-700 dark:text-slate-300 shadow-sm">
                      {a.ability.name} {a.is_hidden && <span className="opacity-50 text-xs ml-1">(Hidden)</span>}
                    </span>
                  ))}
               </div>
            </div>
          </div>
        </div>

        {/* Evolution Chain */}
        {evolutionList.length > 1 && (
          <div className="mt-16 bg-white/40 dark:bg-slate-800/40 backdrop-blur-xl rounded-3xl p-8 border border-white/50 dark:border-slate-700/50">
            <h3 className="text-2xl font-bold mb-8 text-center text-slate-800 dark:text-white">Evolution Chain</h3>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
              {evolutionList.map((evo, index) => (
                <React.Fragment key={evo.id}>
                  <Link to={`/pokemon/${evo.id}`} className="group flex flex-col items-center">
                    <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg border border-white/30 dark:border-slate-700/50 shadow-lg p-4 transition-transform group-hover:scale-110 flex items-center justify-center">
                       <img src={evo.image} alt={evo.name} className="max-w-full max-h-full object-contain filter drop-shadow-md" />
                    </div>
                    <span className="mt-4 font-bold capitalize text-slate-700 dark:text-slate-200 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                      {evo.name}
                    </span>
                  </Link>
                  {index < evolutionList.length - 1 && (
                    <div className="hidden md:flex flex-col items-center mt-[-3rem]">
                       <ArrowLeft className="w-8 h-8 text-slate-400 rotate-180" />
                    </div>
                  )}
                   {index < evolutionList.length - 1 && (
                    <div className="flex md:hidden flex-col items-center my-2">
                       <ArrowLeft className="w-6 h-6 text-slate-400 -rotate-90" />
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
