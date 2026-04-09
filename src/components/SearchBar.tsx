import React from 'react';
import { Search, Filter, Layers } from 'lucide-react';
import { cn } from '../utils/cn';

interface SearchBarProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  selectedType: string;
  setSelectedType: (type: string) => void;
  selectedGen: string;
  setSelectedGen: (gen: string) => void;
  types: string[];
}

export const SearchBar: React.FC<SearchBarProps> = ({ 
  searchTerm, setSearchTerm, 
  selectedType, setSelectedType,
  selectedGen, setSelectedGen,
  types 
}) => {
  return (
    <div className="flex flex-col sm:flex-row gap-4 w-full max-w-4xl mx-auto mb-8">
      <div className="relative flex-1">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none z-10">
          <Search className="h-5 w-5 text-slate-400" />
        </div>
        <input
          type="text"
          className={cn(
            "block w-full pl-10 pr-3 py-3 border border-slate-200 dark:border-slate-700/50 rounded-xl leading-5",
            "bg-white/70 dark:bg-slate-800/70 backdrop-blur-md shadow-sm",
            "placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 sm:text-sm transition-colors",
            "text-slate-900 dark:text-white"
          )}
          placeholder="Search Pokémon... (try Pikachu)"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="relative w-full sm:w-48">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none z-10">
          <Layers className="h-5 w-5 text-slate-400" />
        </div>
        <select
          className={cn(
            "block w-full pl-10 pr-10 py-3 border border-slate-200 dark:border-slate-700/50 rounded-xl leading-5 appearance-none",
            "bg-white/70 dark:bg-slate-800/70 backdrop-blur-md shadow-sm",
            "focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 sm:text-sm transition-colors cursor-pointer",
            "text-slate-900 dark:text-white"
          )}
          value={selectedGen}
          onChange={(e) => setSelectedGen(e.target.value)}
        >
          <option value="">All Generations</option>
          <option value="Gen 1">Gen 1</option>
          <option value="Gen 2">Gen 2</option>
          <option value="Gen 3">Gen 3</option>
          <option value="Gen 4">Gen 4</option>
          <option value="Gen 5">Gen 5</option>
          <option value="Gen 6">Gen 6</option>
          <option value="Gen 7">Gen 7</option>
          <option value="Gen 8">Gen 8</option>
          <option value="Gen 9">Gen 9</option>
        </select>
        <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none z-10">
          <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
        </div>
      </div>

      <div className="relative w-full sm:w-48">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none z-10">
          <Filter className="h-5 w-5 text-slate-400" />
        </div>
        <select
          className={cn(
            "block w-full pl-10 pr-10 py-3 border border-slate-200 dark:border-slate-700/50 rounded-xl leading-5 appearance-none",
            "bg-white/70 dark:bg-slate-800/70 backdrop-blur-md shadow-sm",
            "focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 sm:text-sm transition-colors cursor-pointer",
            "text-slate-900 dark:text-white capitalize"
          )}
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value)}
        >
          <option value="">All Types</option>
          {types.map(t => (
            <option key={t} value={t} className="capitalize">{t}</option>
          ))}
        </select>
        <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none z-10">
          <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
        </div>
      </div>
    </div>
  );
};
