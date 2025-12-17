import { motion } from "framer-motion";
import { useState } from "react";

interface PianoKeyProps {
  note: string;
  isBlack?: boolean;
  isActive?: boolean;
  isCorrect?: boolean | null;
  onPress: () => void;
  delay?: number;
}

export const PianoKey = ({ 
  note, 
  isBlack = false, 
  isActive = false,
  isCorrect = null,
  onPress,
  delay = 0
}: PianoKeyProps) => {
  const [isPressed, setIsPressed] = useState(false);

  const handlePress = () => {
    setIsPressed(true);
    onPress();
    setTimeout(() => setIsPressed(false), 150);
  };

  const getKeyColor = () => {
    if (isCorrect === true) return isBlack ? "bg-green" : "bg-green/80";
    if (isCorrect === false) return isBlack ? "bg-destructive" : "bg-destructive/80";
    if (isActive) return isBlack ? "bg-primary" : "bg-primary/20";
    return isBlack ? "bg-foreground" : "bg-card";
  };

  return (
    <motion.button
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, type: "spring", stiffness: 200 }}
      whileHover={{ scale: isBlack ? 1.05 : 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={handlePress}
      className={`
        relative select-none cursor-pointer transition-all duration-150
        ${isBlack 
          ? `w-10 md:w-12 h-28 md:h-32 -mx-5 md:-mx-6 z-10 rounded-b-lg shadow-lg ${getKeyColor()}` 
          : `w-14 md:w-16 h-44 md:h-52 rounded-b-xl border-2 border-border/50 shadow-card ${getKeyColor()}`
        }
        ${isPressed ? "animate-key-press" : ""}
      `}
    >
      {/* Key label */}
      <span 
        className={`
          absolute bottom-3 left-1/2 -translate-x-1/2 font-bold text-sm
          ${isBlack ? "text-primary-foreground" : "text-muted-foreground"}
        `}
      >
        {note}
      </span>
      
      {/* Glow effect when active */}
      {isActive && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1, repeat: Infinity }}
          className={`
            absolute inset-0 rounded-b-xl
            ${isBlack ? "bg-primary/30" : "bg-primary/10"}
          `}
        />
      )}
      
      {/* Success/Error indicator */}
      {isCorrect !== null && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute top-4 left-1/2 -translate-x-1/2"
        >
          {isCorrect ? (
            <span className="text-2xl">✓</span>
          ) : (
            <span className="text-2xl">✗</span>
          )}
        </motion.div>
      )}
    </motion.button>
  );
};
