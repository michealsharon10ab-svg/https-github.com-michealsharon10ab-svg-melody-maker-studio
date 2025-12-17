import { motion } from "framer-motion";
import { PianoKey } from "./PianoKey";

interface PianoProps {
  activeNote?: string;
  correctNote?: string | null;
  onKeyPress: (note: string) => void;
}

const whiteKeys = ["C", "D", "E", "F", "G", "A", "B"];
const blackKeys = ["C#", "D#", null, "F#", "G#", "A#", null];

export const Piano = ({ activeNote, correctNote, onKeyPress }: PianoProps) => {
  const getCorrectState = (note: string): boolean | null => {
    if (!correctNote) return null;
    if (note === activeNote && note === correctNote) return true;
    if (note === activeNote && note !== correctNote) return false;
    return null;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative flex justify-center items-end bg-card p-6 rounded-3xl shadow-card border-2 border-border/50"
    >
      {/* Piano frame */}
      <div className="relative flex">
        {/* White keys */}
        <div className="flex gap-1">
          {whiteKeys.map((note, index) => (
            <PianoKey
              key={note}
              note={note}
              isActive={activeNote === note}
              isCorrect={getCorrectState(note)}
              onPress={() => onKeyPress(note)}
              delay={index * 0.05}
            />
          ))}
        </div>
        
        {/* Black keys overlay */}
        <div className="absolute top-0 left-0 flex">
          <div className="w-14 md:w-16" /> {/* Offset for first key */}
          {blackKeys.map((note, index) => (
            note ? (
              <PianoKey
                key={note}
                note={note}
                isBlack
                isActive={activeNote === note}
                isCorrect={getCorrectState(note)}
                onPress={() => onKeyPress(note)}
                delay={index * 0.05 + 0.2}
              />
            ) : (
              <div key={`empty-${index}`} className="w-14 md:w-16" />
            )
          ))}
        </div>
      </div>
    </motion.div>
  );
};
