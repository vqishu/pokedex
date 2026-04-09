import React, { useState, useEffect, useCallback, useRef } from 'react';
import { PokemonCard } from '../components/PokemonCard';
import { SearchBar } from '../components/SearchBar';
import { getAllPokemonList, getAllTypes } from '../services/pokeApi';
import { legendaryPokemon, mythicalPokemon } from '../data/legendaries';
import { Loader2, Sparkles, Filter, Ghost } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../utils/cn';

export const Home = () => {
  const [allPokemon, setAllPokemon] = useState<any[]>([]); // ALL 1000+
  const [displayedList, setDisplayedList] = useState<any[]>([]); // Sliced for render
  const [filteredList, setFilteredList] = useState<any[]>([]); // Result after filters
  const [types, setTypes] = useState<string[]>([]);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [selectedGen, setSelectedGen] = useState('');
  const [selectedClass, setSelectedClass] = useState(''); // 'legendary', 'mythical'
  
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const itemsPerPage = 24;
  
  const observer = useRef<IntersectionObserver | null>(null);
  
  useEffect(() => {
    const initFetch = async () => {
      try {
        setLoading(true);
        const data = await getAllPokemonList(1300, 0);
        setAllPokemon(data.results);
        setFilteredList(data.results);
        
        const typeData = await getAllTypes();
        setTypes(typeData.results.map((t: any) => t.name).filter((n:string) => n !== 'unknown' && n !== 'shadow' && n !== 'stellar'));
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    initFetch();
  }, []);

  useEffect(() => {
    let result = allPokemon;
    
    if (searchTerm) {
      result = result.filter(p => p.name.includes(searchTerm.toLowerCase()));
    }
    
    if (selectedClass === 'legendary') {
       result = result.filter(p => legendaryPokemon.includes(p.name));
    } else if (selectedClass === 'mythical') {
       result = result.filter(p => mythicalPokemon.includes(p.name));
    }

    if (selectedGen) {
      const generations = [
        { label: 'Gen 1', range: [1, 151] },
        { label: 'Gen 2', range: [152, 251] },
        { label: 'Gen 3', range: [252, 386] },
        { label: 'Gen 4', range: [387, 493] },
        { label: 'Gen 5', range: [494, 649] },
        { label: 'Gen 6', range: [650, 721] },
        { label: 'Gen 7', range: [722, 809] },
        { label: 'Gen 8', range: [810, 905] },
        { label: 'Gen 9', range: [906, 1010] },
      ];
      const match = generations.find(g => g.label === selectedGen);
      if (match) {
        result = result.filter(p => {
          const parts = p.url.split('/').filter(Boolean);
          const id = parseInt(parts[parts.length - 1], 10);
          return id >= match.range[0] && id <= match.range[1];
        });
      }
    }

    if (selectedType) {
       const fetchTypeList = async () => {
           try {
             setLoading(true);
             setFilteredList([]);
             setPage(1);
             const r = await fetch(`https://pokeapi.co/api/v2/type/${selectedType}`);
             const d = await r.json();
             const typeNames = d.pokemon.map((p:any) => p.pokemon.name);
             const final = result.filter(p => typeNames.includes(p.name));
             setFilteredList(final);
             setPage(1);
           } catch(err) {
             console.error(err);
             setFilteredList([]);
           } finally {
             setLoading(false);
           }
       };
       fetchTypeList();
    } else {
       setFilteredList(result);
       setPage(1);
    }
  }, [searchTerm, selectedType, selectedGen, selectedClass, allPokemon]);

  useEffect(() => {
    setDisplayedList(filteredList.slice(0, page * itemsPerPage));
  }, [filteredList, page]);

  const lastElementRef = useCallback((node: HTMLDivElement) => {
    if (loading) return;
    if (observer.current) observer.current.disconnect();
    
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && displayedList.length < filteredList.length) {
        setPage(prev => prev + 1);
      }
    });
    
    if (node) observer.current.observe(node);
  }, [loading, displayedList.length, filteredList.length]);

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen"
    >
      <div className="text-center mb-16 relative">
        <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="absolute -top-10 left-1/2 -translate-x-1/2 text-primary/10 font-black text-9xl italic z-0 whitespace-nowrap select-none"
        >
            TRAINER CENTRAL
        </motion.div>
        
        <div className="relative z-10">
          <div className="flex items-center justify-center gap-2 mb-4">
               <Sparkles className="w-6 h-6 text-primary" />
               <h1 className="text-6xl font-black text-foreground tracking-tighter uppercase italic">
                 Poké<span className="text-primary">dex</span> Explorer
               </h1>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg font-medium italic">
            "Your journey to become a Pokémon Master begins here. Search, learn, and catch them all!"
          </p>
        </div>
      </div>

      <div className="mb-12 flex flex-col items-center">
         <SearchBar 
            searchTerm={searchTerm} setSearchTerm={setSearchTerm}
            selectedType={selectedType} setSelectedType={setSelectedType}
            selectedGen={selectedGen} setSelectedGen={setSelectedGen}
            types={types}
         />
         
         <div className="flex flex-wrap items-center justify-center gap-3 sm:-mt-4">
             <button
               onClick={() => setSelectedClass('')}
               className={cn(
                   "px-6 py-2 rounded-2xl text-xs font-black uppercase tracking-widest transition-all",
                   selectedClass === '' ? "bg-foreground text-background shadow-xl" : "bg-card text-muted-foreground border border-border hover:text-foreground"
               )}
             >All Base</button>
             <div className="w-[1px] h-4 bg-border hidden sm:block mx-1" />
             <button
               onClick={() => setSelectedClass('legendary')}
               className={cn(
                   "px-6 py-2 rounded-2xl text-xs font-black uppercase tracking-widest transition-all",
                   selectedClass === 'legendary' ? "bg-yellow-500 text-white shadow-xl shadow-yellow-500/30" : "bg-card text-muted-foreground border border-border hover:text-yellow-600"
               )}
             >Legendary</button>
             <button
               onClick={() => setSelectedClass('mythical')}
               className={cn(
                   "px-6 py-2 rounded-2xl text-xs font-black uppercase tracking-widest transition-all",
                   selectedClass === 'mythical' ? "bg-pink-500 text-white shadow-xl shadow-pink-500/30" : "bg-card text-muted-foreground border border-border hover:text-pink-600"
               )}
             >Mythical</button>
         </div>
      </div>

      <AnimatePresence mode="wait">
        {loading && page === 1 ? (
          <motion.div 
            key="loading"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="flex flex-col justify-center items-center h-96 opacity-50"
          >
             <Loader2 className="w-16 h-16 animate-spin text-primary mb-4" />
             <p className="font-black uppercase tracking-[0.3em] text-xs text-muted-foreground">Syncing with PokeAPI...</p>
          </motion.div>
        ) : (
          <motion.div 
            key="results"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="w-full"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {displayedList.map((p, index) => {
                const isLast = index === displayedList.length - 1;
                return (
                  <div key={p.name} ref={isLast ? lastElementRef : null}>
                    <PokemonCard name={p.name} url={p.url} />
                  </div>
                )
              })}
            </div>
            
            {displayedList.length === 0 && !loading && (
              <div className="text-center py-32 flex flex-col items-center">
                <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-6">
                    <Ghost className="w-10 h-10 text-muted-foreground/30" />
                </div>
                <h3 className="text-3xl font-black text-foreground uppercase italic tracking-tighter">No Specimens Found</h3>
                <p className="text-muted-foreground mt-2 font-medium">Try adjusting your sensors (filters) to find what you're looking for.</p>
                <button 
                  onClick={() => { setSearchTerm(''); setSelectedType(''); setSelectedGen(''); setSelectedClass(''); }}
                  className="mt-8 px-8 py-3 bg-primary text-primary-foreground rounded-xl font-black uppercase tracking-widest text-xs shadow-lg shadow-primary/30 hover:scale-110 transition-transform"
                >
                    Reset All Filters
                </button>
              </div>
            )}

            {loading && page > 1 && (
              <div className="flex justify-center py-16">
                <Loader2 className="w-10 h-10 animate-spin text-primary" />
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
