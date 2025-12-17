import { motion } from "framer-motion";
import { Play, Check, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";

interface LessonCardProps {
  title: string;
  description: string;
  progress: number;
  status: "completed" | "current" | "locked";
  delay?: number;
  onStart?: () => void;
}

export const LessonCard = ({ 
  title, 
  description, 
  progress, 
  status, 
  delay = 0,
  onStart 
}: LessonCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, type: "spring" }}
      whileHover={status !== "locked" ? { scale: 1.02, x: 8 } : {}}
      className={`relative p-5 rounded-2xl border-2 transition-all ${
        status === "completed" 
          ? "bg-green/5 border-green/30" 
          : status === "current"
          ? "bg-card border-primary/50 shadow-card"
          : "bg-muted/30 border-border opacity-70"
      }`}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            {status === "completed" && (
              <span className="bg-green text-white text-xs font-bold px-2 py-0.5 rounded-full">
                Complete!
              </span>
            )}
            {status === "current" && (
              <span className="bg-primary text-primary-foreground text-xs font-bold px-2 py-0.5 rounded-full animate-pulse">
                In Progress
              </span>
            )}
          </div>
          <h3 className="font-bold text-lg text-foreground">{title}</h3>
          <p className="text-sm text-muted-foreground mt-1">{description}</p>
          
          {status !== "locked" && (
            <div className="mt-3">
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ delay: delay + 0.3, duration: 0.8, ease: "easeOut" }}
                  className={`h-full rounded-full ${
                    status === "completed" ? "bg-green" : "gradient-primary"
                  }`}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-1">{progress}% complete</p>
            </div>
          )}
        </div>
        
        <div>
          {status === "completed" ? (
            <div className="w-12 h-12 rounded-full bg-green/20 flex items-center justify-center">
              <Check className="text-green" size={24} />
            </div>
          ) : status === "current" ? (
            <Button onClick={onStart} size="icon" className="w-12 h-12 rounded-full">
              <Play size={20} />
            </Button>
          ) : (
            <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
              <Lock className="text-muted-foreground" size={20} />
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
