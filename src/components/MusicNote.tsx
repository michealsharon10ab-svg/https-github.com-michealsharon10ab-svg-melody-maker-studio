import { motion } from "framer-motion";

interface MusicNoteProps {
  className?: string;
  delay?: number;
  size?: number;
}

export const MusicNote = ({ className = "", delay = 0, size = 24 }: MusicNoteProps) => {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      initial={{ opacity: 0, y: 20 }}
      animate={{ 
        opacity: 1, 
        y: 0,
      }}
      transition={{ 
        delay,
        duration: 0.5,
      }}
    >
      <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
    </motion.svg>
  );
};

export const DoubleNote = ({ className = "", delay = 0, size = 32 }: MusicNoteProps) => {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ 
        opacity: 1, 
        scale: 1,
      }}
      transition={{ 
        delay,
        duration: 0.4,
        type: "spring",
      }}
    >
      <path d="M21 3v12.5a3.5 3.5 0 0 1-3.5 3.5 3.5 3.5 0 0 1-3.5-3.5 3.5 3.5 0 0 1 3.5-3.5c.54 0 1.05.12 1.5.34V6.47L9 8.6v8.9A3.5 3.5 0 0 1 5.5 21 3.5 3.5 0 0 1 2 17.5 3.5 3.5 0 0 1 5.5 14c.54 0 1.05.12 1.5.34V6l14-3z" />
    </motion.svg>
  );
};

export const FloatingNotes = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div
        className="absolute top-20 left-10 text-primary/30"
        animate={{ y: [-10, 10, -10], rotate: [-5, 5, -5] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <MusicNote size={40} />
      </motion.div>
      <motion.div
        className="absolute top-40 right-20 text-secondary/30"
        animate={{ y: [10, -10, 10], rotate: [5, -5, 5] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      >
        <DoubleNote size={48} />
      </motion.div>
      <motion.div
        className="absolute bottom-32 left-1/4 text-pink/30"
        animate={{ y: [-15, 15, -15], rotate: [-10, 10, -10] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <MusicNote size={32} />
      </motion.div>
      <motion.div
        className="absolute top-1/3 right-10 text-accent/40"
        animate={{ y: [5, -15, 5], rotate: [0, 10, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
      >
        <MusicNote size={28} />
      </motion.div>
      <motion.div
        className="absolute bottom-20 right-1/3 text-purple/30"
        animate={{ y: [-8, 12, -8], rotate: [5, -5, 5] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
      >
        <DoubleNote size={36} />
      </motion.div>
    </div>
  );
};
