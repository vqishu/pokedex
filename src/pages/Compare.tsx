import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { getPokemonDetails } from '../services/pokeApi';
import { Search, Loader2 } from 'lucide-react';
import { cn } from '../utils/cn';
import { getTypeColor } from '../utils/colors';

export const Compare = () => {
  const [input1, setInput1] = useState('');
  const [input2, setInput2] = useState('');
  const [query1, setQuery1] = useState('');
  const [query2, setQuery2] = useState('');

  const [data1, setData1] = useState<any>(null);
  const [data2, setData2] = useState<any>(null);
  const [loading1, setLoading1] = useState(false);
  const [loading2, setLoading2] = useState(false);
  const [error1, setError1] = useState('');
  const [error2, setError2] = useState('');

  useEffect(() => {
    if (!query1) {
      setData1(null);
      setError1('');
      return;
    }
    const fetchData = async () => {
      setLoading1(true);
      setError1('');
      console.log(`Fetching Pokemon 1: ${query1}`);
      try {
        const d = await getPokemonDetails(query1);
        setData1(d);
        console.log(`Pokemon 1 data:`, d.name);
      } catch (err: any) {
        console.error("Error fetching Pokemon 1:", err);
        setError1(`Pokémon "${query1}" not found!`);
        setData1(null);
      } finally {
        setLoading1(false);
      }
    };
    fetchData();
  }, [query1]);

  useEffect(() => {
    if (!query2) {
      setData2(null);
      setError2('');
      return;
    }
    const fetchData = async () => {
      setLoading2(true);
      setError2('');
      console.log(`Fetching Pokemon 2: ${query2}`);
      try {
        const d = await getPokemonDetails(query2);
        setData2(d);
        console.log(`Pokemon 2 data:`, d.name);
      } catch (err: any) {
        console.error("Error fetching Pokemon 2:", err);
        setError2(`Pokémon "${query2}" not found!`);
        setData2(null);
      } finally {
        setLoading2(false);
      }
    };
    fetchData();
  }, [query2]);

  const handleSearch = (player: 1 | 2) => {
    if (player === 1) {
      setQuery1(input1.toLowerCase().trim());
    } else {
      setQuery2(input2.toLowerCase().trim());
    }
  };

  const renderPokemonBox = (
    player: 1 | 2,
    input: string, setInput: any,
    data: any, loading: boolean, error: string
  ) => {
    const oppData = player === 1 ? data2 : data1;

    return (
      <div className="flex-1 w-full flex flex-col items-center">
         <div className="relative w-full max-w-sm mb-6">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="text"
              className={cn(
                "block w-full pl-10 pr-24 py-3 border border-slate-200 dark:border-slate-700/50 rounded-xl leading-5",
                "bg-white/70 dark:bg-slate-800/70 backdrop-blur-md shadow-sm",
                "placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-500 sm:text-sm text-slate-900 dark:text-white transition-colors"
              )}
              placeholder={`Enter Pokémon ${player} name/ID...`}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch(player)}
            />
            <button 
              onClick={() => handleSearch(player)}
              className="absolute inset-y-1.5 right-1.5 px-3 bg-red-500 text-white rounded-lg text-sm font-bold shadow hover:bg-red-600 transition-colors"
            >
              Search
            </button>
         </div>

         {loading && (
           <div className="h-[400px] flex items-center justify-center">
              <Loader2 className="w-10 h-10 animate-spin text-red-500" />
           </div>
         )}

         {error && !loading && (
            <div className="w-full bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-4 rounded-2xl text-center font-semibold mt-4 border border-red-200 dark:border-red-900/50 shadow-sm">
               {error}
            </div>
         )}

         {!loading && !error && data && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-sm bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-white/40 dark:border-slate-700/50 shadow-2xl p-6 rounded-[2rem] flex flex-col items-center relative overflow-hidden transition-all hover:shadow-red-500/10 group">
                <div className={cn("absolute -top-10 -right-10 w-40 h-40 rounded-full opacity-20 blur-2xl group-hover:opacity-40 transition-opacity", getTypeColor(data.types?.[0]?.type?.name || 'normal'))} />
                <img src={data.sprites?.other?.['official-artwork']?.front_default || data.sprites?.front_default || '/placeholder.png'} alt={data.name} className="w-44 h-44 object-contain filter drop-shadow-2xl mb-2 relative z-10 group-hover:scale-110 transition-transform duration-500 ease-out" />
                <h2 className="text-3xl font-black capitalize text-slate-900 dark:text-white mb-3 z-10 tracking-tight">{data.name}</h2>
                <div className="flex gap-2 mb-8 relative z-10 justify-center flex-wrap">
                  {data.types?.map((t: any) => (
                    <span key={t.type?.name || 'unknown'} className={cn("px-4 py-1.5 rounded-full text-[11px] font-black text-white shadow-md capitalize tracking-widest", getTypeColor(t.type?.name || 'normal'))}>
                      {t.type?.name || 'Unknown'}
                    </span>
                  ))}
                </div>

                <div className="w-full space-y-4 relative z-10">
                   {data.stats?.map((s: any) => {
                     let isStronger = false;
                     let isWeaker = false;
                     if (oppData) {
                       const oppStat = oppData.stats?.find((os: any) => os.stat.name === s.stat.name)?.base_stat || 0;
                       isStronger = s.base_stat > oppStat;
                       isWeaker = s.base_stat < oppStat;
                     }

                     const maxVal = 255;
                     const percent = Math.min(100, Math.round((s.base_stat / maxVal) * 100));

                     return (
                       <div key={s.stat.name} className="flex flex-col text-sm">
                         <div className="flex justify-between mb-1">
                           <span className="font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest text-[10px]">{s.stat.name.replace('special-', 'sp.')}</span>
                           <span className={cn("font-black", 
                              isStronger ? "text-green-500" : isWeaker ? "text-red-500" : "text-slate-800 dark:text-slate-200"
                           )}>
                             {s.base_stat}
                           </span>
                         </div>
                         <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-700/50 rounded-full overflow-hidden shadow-inner flex">
                           <motion.div 
                             initial={{ width: 0 }} animate={{ width: `${percent}%` }} transition={{ duration: 1, ease: "easeOut" }}
                             className={cn("h-full rounded-full", isStronger ? "bg-green-500" : isWeaker ? "bg-red-500" : "bg-blue-500")} 
                           />
                         </div>
                       </div>
                     );
                   })}
                   <div className="pt-6 border-t-2 border-slate-200/50 dark:border-slate-700/50 mt-6 flex justify-between font-black text-xl items-center">
                      <span className="text-slate-800 dark:text-slate-200 tracking-tight">TOTAL</span>
                      <span className={cn(
                        "px-4 py-1.5 rounded-xl border-2",
                        !oppData ? "bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200" :
                        (data.stats?.reduce((acc: number, s: any) => acc + s.base_stat, 0) > oppData.stats?.reduce((acc: number, os: any) => acc + os.base_stat, 0)) ? "bg-green-100 dark:bg-green-900/30 border-green-500 text-green-600" :
                        (data.stats?.reduce((acc: number, s: any) => acc + s.base_stat, 0) < oppData.stats?.reduce((acc: number, os: any) => acc + os.base_stat, 0)) ? "bg-red-100 dark:bg-red-900/30 border-red-500 text-red-600" :
                        "bg-blue-100 dark:bg-blue-900/30 border-blue-500 text-blue-600"
                      )}>
                        {data.stats?.reduce((acc: number, s: any) => acc + s.base_stat, 0) || 0}
                      </span>
                   </div>
                </div>
            </motion.div>
         )}

         {!data && !loading && !error && (
            <div className="w-full max-w-sm h-[400px] border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-[2rem] flex flex-col items-center justify-center opacity-70 bg-slate-50/50 dark:bg-slate-800/30">
               <Search className="w-12 h-12 text-slate-300 dark:text-slate-600 mb-4" />
               <span className="text-slate-500 dark:text-slate-400 font-semibold text-center px-8">Ready for battle! Search a Pokémon above.</span>
            </div>
         )}
      </div>
    );
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen"
    >
      <div className="text-center mb-16">
        <h1 className="text-5xl font-black text-slate-900 dark:text-white mb-6 tracking-tight">
          Battle <span className="text-red-500">Compare</span>
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-lg max-w-2xl mx-auto font-medium">
          See who comes out on top! Enter two Pokémon names to flawlessly compare their base stats side-by-side.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-6 lg:gap-12 items-start w-full justify-center">
         {renderPokemonBox(1, input1, setInput1, data1, loading1, error1)}
         
         <div className="flex md:flex-col items-center justify-center shrink-0 py-8 md:py-0 md:pt-64">
            <div className="bg-gradient-to-br from-red-500 to-rose-600 text-white w-20 h-20 rounded-full flex items-center justify-center font-black text-3xl shadow-xl shadow-red-500/40 z-10 relative border-4 border-white dark:border-slate-900 transform md:-rotate-12 hover:scale-110 transition-transform cursor-default select-none">
               VS
            </div>
         </div>

         {renderPokemonBox(2, input2, setInput2, data2, loading2, error2)}
      </div>
    </motion.div>
  );
};
