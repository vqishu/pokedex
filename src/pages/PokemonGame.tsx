import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getPokemonDetails } from '../services/pokeApi';
import { Loader2, RefreshCw, Trophy, Target, Send } from 'lucide-react';
import { cn } from '../utils/cn';
import confetti from 'canvas-confetti';

export const PokemonGame = () => {
  const [pokemon, setPokemon] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [guess, setGuess] = useState('');
  const [revealed, setRevealed] = useState(false);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => Number(localStorage.getItem('pokedex_highscore')) || 0);
  const inputRef = useRef<HTMLInputElement>(null);

  const fetchRandomPokemon = async () => {
    setLoading(true);
    setRevealed(false);
    setFeedback(null);
    setGuess('');
    try {
      const randomId = Math.floor(Math.random() * 1010) + 1;
      const data = await getPokemonDetails(randomId);
      setPokemon(data);
    } catch (error) {
      console.error("Game Fetch Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRandomPokemon();
  }, []);

  useEffect(() => {
    if (!loading && inputRef.current) {
        inputRef.current.focus();
    }
  }, [loading]);

  const handleGuess = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!pokemon || revealed) return;

    if (guess.toLowerCase().trim() === pokemon.name.toLowerCase()) {
      setFeedback('correct');
      setRevealed(true);
      const newScore = score + 1;
      setScore(newScore);
      if (newScore > highScore) {
        setHighScore(newScore);
        localStorage.setItem('pokedex_highscore', String(newScore));
      }
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ef4444', '#ffffff', '#000000']
      });
    } else {
      setFeedback('incorrect');
      setScore(0);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto min-h-screen flex flex-col items-center"
    >
      <div className="text-center mb-10 w-full">
        <h1 className="text-5xl font-black text-foreground mb-4 tracking-tighter uppercase italic">
          Who's That <span className="text-primary">Pokémon?</span>
        </h1>
        <div className="flex justify-center gap-8 mb-4">
             <div className="flex flex-col items-center">
                 <div className="flex items-center gap-2 text-muted-foreground font-bold uppercase text-xs tracking-widest mb-1">
                     <Target className="w-3 h-3" /> Streak
                 </div>
                 <span className="text-3xl font-black text-foreground">{score}</span>
             </div>
             <div className="flex flex-col items-center">
                 <div className="flex items-center gap-2 text-muted-foreground font-bold uppercase text-xs tracking-widest mb-1">
                     <Trophy className="w-3 h-3 text-yellow-500" /> High Score
                 </div>
                 <span className="text-3xl font-black text-foreground">{highScore}</span>
             </div>
        </div>
      </div>

      <div className="relative w-full max-w-md aspect-square mb-12 flex items-center justify-center p-8 glass rounded-[3rem] shadow-2xl overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 opacity-50" />
        
        {loading ? (
            <Loader2 className="w-16 h-16 animate-spin text-primary" />
        ) : (
            <div className="relative z-10 w-full h-full flex items-center justify-center">
                <motion.img 
                  key={pokemon?.id}
                  initial={{ scale: 0.5, opacity: 0, rotate: -15 }}
                  animate={{ scale: 1, opacity: 1, rotate: 0 }}
                  src={pokemon.sprites?.other?.['official-artwork']?.front_default || pokemon.sprites?.front_default}
                  alt="Mystery Pokemon"
                  className={cn(
                    "w-full h-full object-contain filter drop-shadow-2xl transition-all duration-700 ease-in-out",
                    !revealed ? "brightness-0 contrast-100 dark:brightness-0" : "scale-110"
                  )}
                />
            </div>
        )}

        <AnimatePresence>
            {revealed && (
                <motion.div 
                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    className="absolute bottom-6 left-0 right-0 flex justify-center px-4"
                >
                    <div className="bg-primary text-primary-foreground px-8 py-3 rounded-2xl font-black text-xl shadow-xl shadow-primary/40 uppercase tracking-widest">
                        It's {pokemon.name}!
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
      </div>

      <div className="w-full max-w-md space-y-6">
          <form onSubmit={handleGuess} className="relative">
              <input 
                ref={inputRef}
                type="text"
                disabled={loading || revealed}
                value={guess}
                onChange={(e) => setGuess(e.target.value)}
                placeholder="Type your guess..."
                className={cn(
                    "w-full px-8 py-5 rounded-3xl bg-card border-2 font-bold text-lg text-center transition-all outline-none",
                    feedback === 'correct' ? "border-green-500 text-green-600 bg-green-50 dark:bg-green-900/10" :
                    feedback === 'incorrect' ? "border-destructive text-destructive bg-destructive/10 animate-shake" :
                    "border-border focus:border-primary"
                )}
              />
              {!revealed && (
                <button 
                  type="submit"
                  disabled={!guess.trim()}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-3 bg-primary text-primary-foreground rounded-2xl hover:scale-110 transition-transform disabled:opacity-50"
                >
                    <Send className="w-5 h-5" />
                </button>
              )}
          </form>

          <div className="flex gap-4">
              <button 
                onClick={() => setRevealed(true)}
                disabled={loading || revealed}
                className="flex-1 py-4 bg-muted text-muted-foreground font-bold rounded-2xl hover:bg-accent transition-colors uppercase tracking-widest text-xs disabled:opacity-50"
              >
                  Give Up
              </button>
              <button 
                onClick={fetchRandomPokemon}
                className="flex-1 py-4 bg-primary text-primary-foreground font-bold rounded-2xl hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2 uppercase tracking-widest text-xs"
              >
                  <RefreshCw className={cn("w-4 h-4", loading && "animate-spin")} />
                  {revealed ? 'Next Pokémon' : 'New Random'}
              </button>
          </div>
      </div>
    </motion.div>
  );
};
