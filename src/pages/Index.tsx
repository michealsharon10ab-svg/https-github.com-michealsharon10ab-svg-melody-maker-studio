import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Play, BookOpen, Trophy, Users, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/Logo";
import { FloatingNotes, MusicNote, DoubleNote } from "@/components/MusicNote";

const Index = () => {
  const features = [
    {
      icon: Play,
      title: "Interactive Lessons",
      description: "Learn through fun, engaging activities with instant feedback",
      color: "primary",
    },
    {
      icon: Trophy,
      title: "Earn Rewards",
      description: "Collect XP, unlock achievements, and track your progress",
      color: "accent",
    },
    {
      icon: BookOpen,
      title: "Structured Learning",
      description: "Follow a proven curriculum designed for beginners",
      color: "secondary",
    },
    {
      icon: Users,
      title: "Motion-Based",
      description: "Learn with gestures and movement for an immersive experience",
      color: "pink",
    },
  ];

  return (
    <div className="min-h-screen gradient-hero relative overflow-hidden">
      <FloatingNotes />
      
      <div className="relative z-10">
        {/* Header */}
        <header className="container mx-auto px-4 py-6 flex items-center justify-between">
          <Logo />
          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button variant="ghost" size="sm">Log in</Button>
            </Link>
            <Link to="/signup">
              <Button size="sm">Sign up</Button>
            </Link>
          </div>
        </header>

        {/* Hero Section */}
        <main className="container mx-auto px-4 py-12 md:py-20">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-6">
                <Sparkles size={16} />
                Learn music the fun way!
              </span>
              
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-foreground mb-6 leading-tight">
                Make Music{" "}
                <span className="text-gradient">Come Alive</span>
                {" "}With Your Body! 🎵
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                The most fun way to learn musical instruments! Use motion-based 
                controls to play, earn XP, and become a music star. 
                Perfect for kids and beginners.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
            >
              <Link to="/signup">
                <Button size="xl" className="w-full sm:w-auto">
                  Start Learning Free <ArrowRight size={20} />
                </Button>
              </Link>
              <Link to="/login">
                <Button variant="outline" size="xl" className="w-full sm:w-auto">
                  I have an account
                </Button>
              </Link>
            </motion.div>

            {/* Animated Piano Preview */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="relative max-w-lg mx-auto mb-20"
            >
              <div className="bg-card rounded-3xl p-6 shadow-card border-2 border-border/50">
                <div className="flex justify-center gap-1">
                  {["C", "D", "E", "F", "G"].map((note, index) => (
                    <motion.div
                      key={note}
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.7 + index * 0.1 }}
                      whileHover={{ y: -4 }}
                      className="w-12 md:w-14 h-24 md:h-28 bg-card border-2 border-border rounded-b-lg shadow-md flex items-end justify-center pb-2 cursor-pointer hover:bg-primary/5 transition-colors"
                    >
                      <span className="text-muted-foreground font-bold text-sm">{note}</span>
                    </motion.div>
                  ))}
                </div>
                <motion.div
                  className="absolute -top-4 -right-4 text-primary"
                  animate={{ rotate: [0, 10, -10, 0], y: [0, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <MusicNote size={40} />
                </motion.div>
                <motion.div
                  className="absolute -bottom-2 -left-6 text-secondary"
                  animate={{ rotate: [0, -10, 10, 0], y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
                >
                  <DoubleNote size={36} />
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="bg-card rounded-2xl p-6 shadow-card border-2 border-border/50 text-center"
              >
                <div 
                  className={`inline-flex p-4 rounded-2xl mb-4 ${
                    feature.color === "primary" ? "bg-primary/10 text-primary" :
                    feature.color === "secondary" ? "bg-secondary/10 text-secondary" :
                    feature.color === "accent" ? "bg-accent/20 text-accent-foreground" :
                    "bg-pink/10 text-pink"
                  }`}
                >
                  <feature.icon size={32} />
                </div>
                <h3 className="font-bold text-lg text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </main>

        {/* Footer */}
        <footer className="container mx-auto px-4 py-8 text-center text-muted-foreground">
          <p className="text-sm">
            © 2024 MeloLearn. Made with 🎵 for music lovers everywhere.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Index;
