import React, { useState, useEffect, useCallback, useRef } from 'react';
import { PokemonCard } from '../components/PokemonCard';
import { SearchBar } from '../components/SearchBar';
import { getAllPokemonList, getAllTypes } from '../services/pokeApi';
import { legendaryPokemon, mythicalPokemon } from '../data/legendaries';
import { Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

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
      className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen"
    >
      <div className="text-center mb-8">
        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
          Pokédex Explorer
        </h1>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Search and filter all Pokémon from every generation. Catch'em all!
        </p>
      </div>

      <div className="mb-8 flex flex-col items-center">
         <SearchBar 
            searchTerm={searchTerm} setSearchTerm={setSearchTerm}
            selectedType={selectedType} setSelectedType={setSelectedType}
            selectedGen={selectedGen} setSelectedGen={setSelectedGen}
            types={types}
         />
         <div className="flex gap-4 sm:mt-[-1rem]">
             <button
               onClick={() => setSelectedClass('')}
               className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${selectedClass === '' ? 'bg-slate-800 text-white dark:bg-slate-200 dark:text-slate-900' : 'bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400'}`}
             >All</button>
             <button
               onClick={() => setSelectedClass('legendary')}
               className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${selectedClass === 'legendary' ? 'bg-yellow-500 text-white shadow-lg shadow-yellow-500/30' : 'bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400 hover:bg-slate-300 dark:hover:bg-slate-700'}`}
             >Legendary</button>
             <button
               onClick={() => setSelectedClass('mythical')}
               className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${selectedClass === 'mythical' ? 'bg-pink-500 text-white shadow-lg shadow-pink-500/30' : 'bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400 hover:bg-slate-300 dark:hover:bg-slate-700'}`}
             >Mythical</button>
         </div>
      </div>

      {loading && page === 1 ? (
        <div className="flex justify-center items-center h-64">
           <Loader2 className="w-10 h-10 animate-spin text-red-500" />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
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
            <div className="text-center py-20 text-slate-500 dark:text-slate-400 text-xl font-medium">
              No Pokémon found matching your criteria.
            </div>
          )}

          {loading && page > 1 && (
            <div className="flex justify-center py-8">
              <Loader2 className="w-8 h-8 animate-spin text-slate-400" />
            </div>
          )}
        </>
      )}
    </motion.div>
  );
};
