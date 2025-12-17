import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface AchievementBadgeProps {
  icon: LucideIcon;
  title: string;
  description: string;
  unlocked?: boolean;
  delay?: number;
}

export const AchievementBadge = ({ 
  icon: Icon, 
  title, 
  description, 
  unlocked = true, 
  delay = 0 
}: AchievementBadgeProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, type: "spring", stiffness: 300 }}
      whileHover={{ scale: 1.05 }}
      className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-colors ${
        unlocked 
          ? "bg-card border-accent/50 shadow-card" 
          : "bg-muted/50 border-border opacity-60"
      }`}
    >
      <motion.div
        className={`p-3 rounded-xl ${
          unlocked 
            ? "bg-accent text-accent-foreground" 
            : "bg-muted text-muted-foreground"
        }`}
        animate={unlocked ? { rotate: [0, -10, 10, 0] } : {}}
        transition={{ duration: 0.5, delay: delay + 0.3 }}
      >
        <Icon size={28} />
      </motion.div>
      <div>
        <h4 className="font-bold text-foreground">{title}</h4>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </motion.div>
  );
};
