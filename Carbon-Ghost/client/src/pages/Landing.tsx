import { Leaf, ArrowRight, Wind, Zap, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function Landing() {
  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Decorative gradient blobs */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/20 rounded-full blur-3xl opacity-50" />
      <div className="absolute top-1/2 -left-40 w-80 h-80 bg-accent/20 rounded-full blur-3xl opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-24 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider">Carbon Tracking Evolved</span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-display font-bold leading-tight tracking-tight text-foreground">
              Make your <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">impact invisible</span>
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed max-w-xl">
              Track your carbon footprint, visualize your impact with AR, and earn green credits for sustainable choices.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button 
                size="lg" 
                onClick={handleLogin}
                className="bg-primary hover:bg-primary/90 text-white rounded-xl h-14 px-8 text-lg shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300"
              >
                Start Your Journey
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>

            <div className="pt-8 flex items-center gap-8 text-sm font-medium text-muted-foreground">
              <div className="flex items-center gap-2">
                <Wind className="w-5 h-5 text-accent" />
                <span>Real-time Tracking</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-accent" />
                <span>Smart Analysis</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-white dark:bg-card rounded-3xl p-6 shadow-2xl border border-border/50 rotate-3 hover:rotate-0 transition-transform duration-500 ease-out">
              {/* Mock Dashboard UI */}
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Carbon</p>
                    <h3 className="text-3xl font-bold font-display">2.4 tons <span className="text-sm font-normal text-muted-foreground">/ year</span></h3>
                  </div>
                  <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Leaf className="w-6 h-6 text-primary" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-muted/50 p-4 rounded-2xl">
                    <ShoppingBag className="w-5 h-5 text-primary mb-2" />
                    <p className="text-xs text-muted-foreground">Shopping</p>
                    <p className="font-bold">Low Impact</p>
                  </div>
                  <div className="bg-muted/50 p-4 rounded-2xl">
                    <Zap className="w-5 h-5 text-accent mb-2" />
                    <p className="text-xs text-muted-foreground">Energy</p>
                    <p className="font-bold">Renewable</p>
                  </div>
                </div>

                <div className="h-32 bg-secondary/30 rounded-2xl flex items-end p-4 gap-2">
                  {[40, 70, 50, 90, 60, 80, 55].map((h, i) => (
                    <div key={i} className="flex-1 bg-primary/20 rounded-t-sm relative group">
                      <div 
                        className="absolute bottom-0 left-0 right-0 bg-primary rounded-t-sm transition-all duration-500" 
                        style={{ height: `${h}%` }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
