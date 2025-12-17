import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  Flame, 
  Star, 
  Trophy, 
  Music2, 
  Target, 
  Award, 
  Zap,
  Clock,
  LogOut,
  Play
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/Logo";
import { StatCard } from "@/components/StatCard";
import { AchievementBadge } from "@/components/AchievementBadge";
import { LessonCard } from "@/components/LessonCard";
import { FloatingNotes } from "@/components/MusicNote";

const Dashboard = () => {
  const navigate = useNavigate();
  
  const stats = [
    { icon: Flame, label: "Day Streak", value: "7 🔥", color: "primary" as const },
    { icon: Star, label: "Total XP", value: "2,450", color: "accent" as const },
    { icon: Trophy, label: "Lessons Done", value: "24", color: "secondary" as const },
    { icon: Clock, label: "Practice Time", value: "12h", color: "purple" as const },
  ];

  const achievements = [
    { icon: Award, title: "First Note!", description: "Played your first note", unlocked: true },
    { icon: Zap, title: "Speed Demon", description: "Complete a lesson in under 2 min", unlocked: true },
    { icon: Target, title: "Perfect Score", description: "Get 100% on any lesson", unlocked: false },
  ];

  const lessons = [
    { title: "Basic Notes", description: "Learn C, D, E notes", progress: 100, status: "completed" as const },
    { title: "Simple Melodies", description: "Play your first song!", progress: 65, status: "current" as const },
    { title: "Rhythm Basics", description: "Master timing and tempo", progress: 0, status: "locked" as const },
    { title: "Chords Introduction", description: "Combine notes together", progress: 0, status: "locked" as const },
  ];

  return (
    <div className="min-h-screen gradient-hero relative">
      <FloatingNotes />
      
      <div className="relative z-10">
        {/* Header */}
        <header className="border-b border-border/50 bg-card/80 backdrop-blur-sm sticky top-0 z-20">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <Logo size="sm" />
            <div className="flex items-center gap-4">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => navigate("/")}
              >
                <LogOut size={18} /> Log out
              </Button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8">
          {/* Welcome Section */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl md:text-4xl font-extrabold text-foreground mb-2">
              Hey there, Musician! 👋
            </h1>
            <p className="text-lg text-muted-foreground">
              Ready to make some music today? Keep your streak going!
            </p>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {stats.map((stat, index) => (
              <StatCard
                key={stat.label}
                icon={stat.icon}
                label={stat.label}
                value={stat.value}
                color={stat.color}
                delay={index * 0.1}
              />
            ))}
          </div>

          {/* Main Grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Lessons Column */}
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-foreground">Your Lessons</h2>
                <Button variant="ghost" className="text-primary">
                  View all
                </Button>
              </div>
              
              <div className="space-y-4">
                {lessons.map((lesson, index) => (
                  <LessonCard
                    key={lesson.title}
                    title={lesson.title}
                    description={lesson.description}
                    progress={lesson.progress}
                    status={lesson.status}
                    delay={index * 0.1}
                    onStart={() => navigate("/practice")}
                  />
                ))}
              </div>

              {/* Quick Practice Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <Button 
                  onClick={() => navigate("/practice")}
                  size="xl" 
                  className="w-full gradient-primary"
                >
                  <Play size={24} />
                  Start Practice Mode
                </Button>
              </motion.div>
            </div>

            {/* Achievements Column */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-foreground">Achievements</h2>
              
              <div className="space-y-4">
                {achievements.map((achievement, index) => (
                  <AchievementBadge
                    key={achievement.title}
                    icon={achievement.icon}
                    title={achievement.title}
                    description={achievement.description}
                    unlocked={achievement.unlocked}
                    delay={index * 0.1 + 0.3}
                  />
                ))}
              </div>

              {/* Weekly Goal */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
                className="bg-card rounded-2xl p-6 border-2 border-secondary/50 shadow-card"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-xl bg-secondary/20 text-secondary">
                    <Target size={24} />
                  </div>
                  <h3 className="font-bold text-foreground">Weekly Goal</h3>
                </div>
                <p className="text-muted-foreground text-sm mb-4">
                  Practice 5 days this week
                </p>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5, 6, 7].map((day) => (
                    <motion.div
                      key={day}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.7 + day * 0.05 }}
                      className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${
                        day <= 5 
                          ? "bg-secondary text-secondary-foreground" 
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {day <= 5 ? "✓" : day}
                    </motion.div>
                  ))}
                </div>
                <p className="text-sm font-semibold text-secondary mt-3">
                  5/5 days completed! 🎉
                </p>
              </motion.div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
