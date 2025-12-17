import { motion } from "framer-motion";
import { Music } from "lucide-react";

interface LogoProps {
  size?: "sm" | "md" | "lg";
}

export const Logo = ({ size = "md" }: LogoProps) => {
  const sizes = {
    sm: { icon: 24, text: "text-xl" },
    md: { icon: 32, text: "text-2xl" },
    lg: { icon: 48, text: "text-4xl" },
  };

  return (
    <motion.div
      className="flex items-center gap-2"
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 400 }}
    >
      <motion.div
        className="gradient-primary rounded-2xl p-2 shadow-button"
        whileHover={{ rotate: [0, -10, 10, 0] }}
        transition={{ duration: 0.5 }}
      >
        <Music className="text-primary-foreground" size={sizes[size].icon} />
      </motion.div>
      <span className={`font-extrabold ${sizes[size].text} text-primary`}>
        MeloLearn
      </span>
    </motion.div>
  );
};
