import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { PokemonDetail } from './pages/PokemonDetail';
import { Pokeballs } from './pages/Pokeballs';
import { Favorites } from './pages/Favorites';
import { EvolutionStones } from './pages/EvolutionStones';
import { Compare } from './pages/Compare';
import { SeasonsLeagues } from './pages/SeasonsLeagues';
import { PokemonGame } from './pages/PokemonGame';
import { ThemeProvider } from './context/ThemeContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { AnimatePresence } from 'framer-motion';

function App() {
  return (
    <ThemeProvider>
      <FavoritesProvider>
        <Router>
          <div className="min-h-screen relative overflow-hidden transition-colors duration-300">
            {/* Global Background UI Elements */}
            <div className="fixed inset-0 z-0 pointer-events-none">
               <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-red-400/20 dark:bg-red-900/20 blur-[120px]" />
               <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-400/20 dark:bg-blue-900/20 blur-[120px]" />
            </div>

            <div className="relative z-10 flex flex-col min-h-screen">
              <Navbar />
              <main className="flex-grow">
                <AnimatePresence mode="wait">
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/pokemon/:id" element={<PokemonDetail />} />
                    <Route path="/pokeballs" element={<Pokeballs />} />
                    <Route path="/favorites" element={<Favorites />} />
                    <Route path="/compare" element={<Compare />} />
                    <Route path="/seasons" element={<SeasonsLeagues />} />
                    <Route path="/stones" element={<EvolutionStones />} />
            <Route path="/game" element={<PokemonGame />} />
                  </Routes>
                </AnimatePresence>
              </main>
            </div>
          </div>
        </Router>
      </FavoritesProvider>
    </ThemeProvider>
  );
}

export default App;
