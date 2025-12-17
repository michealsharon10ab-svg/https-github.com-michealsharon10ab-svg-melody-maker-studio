import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Star, Heart, Music2, Trophy, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/Logo";
import { Piano } from "@/components/Piano";
import { FloatingNotes, MusicNote } from "@/components/MusicNote";
import { toast } from "sonner";

const allNotes = ["C", "D", "E", "F", "G", "A", "B"];

const Practice = () => {
  const navigate = useNavigate();
  const [currentNote, setCurrentNote] = useState("");
  const [pressedNote, setPressedNote] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [lives, setLives] = useState(3);
  const [totalPlayed, setTotalPlayed] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  const generateNewNote = () => {
    const randomNote = allNotes[Math.floor(Math.random() * allNotes.length)];
    setCurrentNote(randomNote);
    setPressedNote(null);
    setIsCorrect(null);
    setShowResult(false);
  };

  useEffect(() => {
    generateNewNote();
  }, []);

  const handleKeyPress = (note: string) => {
    if (showResult || gameOver) return;

    setPressedNote(note);
    setTotalPlayed(prev => prev + 1);
    
    const correct = note === currentNote;
    setIsCorrect(correct);
    setShowResult(true);

    if (correct) {
      setScore(prev => prev + 10 + streak * 5);
      setStreak(prev => prev + 1);
      toast.success("Perfect! 🎵", { duration: 1000 });
    } else {
      setStreak(0);
      setLives(prev => prev - 1);
      toast.error(`Oops! That was ${note}`, { duration: 1500 });
      
      if (lives <= 1) {
        setGameOver(true);
        return;
      }
    }

    // Auto advance after delay
    setTimeout(() => {
      generateNewNote();
    }, 1200);
  };

  const resetGame = () => {
    setScore(0);
    setStreak(0);
    setLives(3);
    setTotalPlayed(0);
    setGameOver(false);
    generateNewNote();
  };

  return (
    <div className="min-h-screen gradient-hero relative overflow-hidden">
      <FloatingNotes />
      
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="border-b border-border/50 bg-card/80 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => navigate("/dashboard")}
              >
                <ArrowLeft size={24} />
              </Button>
              <Logo size="sm" />
            </div>
            
            {/* Stats */}
            <div className="flex items-center gap-4 md:gap-6">
              <div className="flex items-center gap-1">
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={i < lives ? { scale: [1, 1.2, 1] } : {}}
                    transition={{ duration: 0.3 }}
                  >
                    <Heart 
                      size={24} 
                      className={i < lives ? "text-pink fill-pink" : "text-muted"} 
                    />
                  </motion.div>
                ))}
              </div>
              <div className="flex items-center gap-2 bg-accent/20 px-3 py-1.5 rounded-full">
                <Star className="text-accent" size={20} />
                <span className="font-bold text-foreground">{score}</span>
              </div>
              {streak > 0 && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="flex items-center gap-1 bg-primary/20 px-3 py-1.5 rounded-full"
                >
                  <span className="text-primary font-bold">{streak}x</span>
                </motion.div>
              )}
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 flex flex-col items-center justify-center px-4 py-8 gap-8">
          {gameOver ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center bg-card rounded-3xl p-8 md:p-12 shadow-card border-2 border-border/50 max-w-md"
            >
              <Trophy className="mx-auto text-accent mb-4" size={64} />
              <h2 className="text-3xl font-extrabold text-foreground mb-2">
                Great Practice! 🎉
              </h2>
              <p className="text-muted-foreground mb-6">
                You scored {score} points playing {totalPlayed} notes!
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button onClick={resetGame} size="lg" className="flex-1">
                  <RotateCcw size={20} /> Play Again
                </Button>
                <Button 
                  onClick={() => navigate("/dashboard")} 
                  variant="outline" 
                  size="lg"
                  className="flex-1"
                >
                  Back to Dashboard
                </Button>
              </div>
            </motion.div>
          ) : (
            <>
              {/* Current Note Display */}
              <motion.div
                key={currentNote}
                initial={{ opacity: 0, y: -30, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="text-center"
              >
                <p className="text-lg text-muted-foreground mb-2 font-medium">
                  Play this note:
                </p>
                <div className="relative inline-block">
                  <motion.div
                    animate={{ 
                      boxShadow: [
                        "0 0 20px hsl(16 90% 60% / 0.3)",
                        "0 0 40px hsl(16 90% 60% / 0.5)",
                        "0 0 20px hsl(16 90% 60% / 0.3)"
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-32 h-32 md:w-40 md:h-40 rounded-full gradient-primary flex items-center justify-center"
                  >
                    <span className="text-5xl md:text-6xl font-extrabold text-primary-foreground">
                      {currentNote}
                    </span>
                  </motion.div>
                  <motion.div
                    className="absolute -top-2 -right-2 text-accent"
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <MusicNote size={32} />
                  </motion.div>
                </div>
              </motion.div>

              {/* Feedback */}
              <AnimatePresence>
                {showResult && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    className={`text-2xl font-bold ${
                      isCorrect ? "text-green" : "text-destructive"
                    }`}
                  >
                    {isCorrect ? "🎵 Perfect!" : `Try again! It was ${currentNote}`}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Piano */}
              <div className="w-full max-w-2xl">
                <Piano 
                  activeNote={currentNote}
                  correctNote={showResult ? currentNote : null}
                  onKeyPress={handleKeyPress}
                />
              </div>

              {/* Instructions */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-muted-foreground text-center max-w-md"
              >
                Click or tap the highlighted key to play the note shown above!
              </motion.p>
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default Practice;
