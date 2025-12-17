import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  color: "primary" | "secondary" | "accent" | "pink" | "purple" | "green";
  delay?: number;
}

export const StatCard = ({ icon: Icon, label, value, color, delay = 0 }: StatCardProps) => {
  const colorClasses = {
    primary: "bg-primary/10 text-primary",
    secondary: "bg-secondary/10 text-secondary",
    accent: "bg-accent/20 text-accent-foreground",
    pink: "bg-pink/10 text-pink",
    purple: "bg-purple/10 text-purple",
    green: "bg-green/10 text-green",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, type: "spring", stiffness: 200 }}
      whileHover={{ scale: 1.02, y: -4 }}
      className="bg-card rounded-2xl p-5 shadow-card border-2 border-border/50 cursor-default"
    >
      <div className={`inline-flex p-3 rounded-xl ${colorClasses[color]} mb-3`}>
        <Icon size={24} />
      </div>
      <p className="text-muted-foreground text-sm font-medium mb-1">{label}</p>
      <p className="text-2xl md:text-3xl font-extrabold text-foreground">{value}</p>
    </motion.div>
  );
};
