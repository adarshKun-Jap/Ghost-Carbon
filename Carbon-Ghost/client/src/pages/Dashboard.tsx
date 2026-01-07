import { useProfile } from "@/hooks/use-profile";
import { Layout } from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell 
} from "recharts";
import { Leaf, Scan, Trophy, Globe, ShoppingBag, Car, Zap, Utensils, Loader2 } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";

const COLORS = ['#22c55e', '#84cc16', '#14b8a6', '#f59e0b'];

export default function Dashboard() {
  const { data: profile, isLoading } = useProfile();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-10 h-10 text-primary animate-spin" />
      </div>
    );
  }

  if (!profile) return null; // Should redirect to onboarding

  const breakdownData = [
    { name: 'Transport', value: (profile.breakdown as any).transport, icon: Car, color: COLORS[0] },
    { name: 'Diet', value: (profile.breakdown as any).diet, icon: Utensils, color: COLORS[1] },
    { name: 'Energy', value: (profile.breakdown as any).energy, icon: Zap, color: COLORS[2] },
    { name: 'Shopping', value: (profile.breakdown as any).shopping, icon: ShoppingBag, color: COLORS[3] },
  ];

  const globalAvg = 4500;
  const percentage = Math.round((profile.totalCarbon / globalAvg) * 100);
  const isGood = profile.totalCarbon < globalAvg;

  return (
    <Layout>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-display tracking-tight text-foreground">Overview</h1>
            <p className="text-muted-foreground">Track your impact and green credits</p>
          </div>
          <Link href="/scanner">
            <Button className="rounded-xl gap-2 shadow-lg shadow-primary/20 bg-primary hover:bg-primary/90">
              <Scan className="w-4 h-4" />
              Launch AR Scanner
            </Button>
          </Link>
        </div>

        {/* Hero Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="p-6 h-full bg-gradient-to-br from-primary to-primary/80 text-primary-foreground border-none shadow-xl shadow-primary/20 relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-primary-foreground/80 font-medium">Total Footprint</p>
                    <h2 className="text-4xl font-bold font-display mt-1">{profile.totalCarbon} <span className="text-xl font-normal opacity-80">kg</span></h2>
                  </div>
                  <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                    <Globe className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm opacity-90">
                    <span>vs. Global Average</span>
                    <span>{percentage}%</span>
                  </div>
                  <Progress value={percentage} className="h-2 bg-black/20" indicatorClassName="bg-white" />
                  <p className="text-xs opacity-75 mt-2">
                    {isGood ? "You are doing better than average!" : "Room for improvement."}
                  </p>
                </div>
              </div>
              <Globe className="absolute -bottom-6 -right-6 w-32 h-32 text-white/10" />
            </Card>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card className="p-6 h-full border-border/50 shadow-lg">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <p className="text-muted-foreground font-medium">Green Credits</p>
                  <h2 className="text-4xl font-bold font-display mt-1 text-primary">{profile.greenCredits}</h2>
                </div>
                <div className="bg-accent/20 p-2 rounded-lg">
                  <Leaf className="w-6 h-6 text-accent-foreground" />
                </div>
              </div>
              <div className="bg-secondary/30 rounded-xl p-4 flex items-center gap-3">
                <Trophy className="w-5 h-5 text-yellow-500" />
                <p className="text-sm font-medium">Top 5% in your area</p>
              </div>
            </Card>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="p-6 h-full border-border/50 shadow-lg">
              <h3 className="font-semibold text-lg mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start gap-3 h-auto py-3 rounded-xl border-2 hover:border-primary hover:bg-primary/5">
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <Car className="w-4 h-4 text-primary" />
                  </div>
                  <div className="text-left">
                    <div className="font-medium">Log Commute</div>
                    <div className="text-xs text-muted-foreground">+5 Credits</div>
                  </div>
                </Button>
                <Button variant="outline" className="w-full justify-start gap-3 h-auto py-3 rounded-xl border-2 hover:border-primary hover:bg-primary/5">
                  <div className="bg-accent/20 p-2 rounded-lg">
                    <Utensils className="w-4 h-4 text-accent-foreground" />
                  </div>
                  <div className="text-left">
                    <div className="font-medium">Log Meal</div>
                    <div className="text-xs text-muted-foreground">+3 Credits</div>
                  </div>
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
             initial={{ opacity: 0, scale: 0.95 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card className="p-6 border-border/50 shadow-lg">
              <h3 className="font-semibold text-lg mb-6">Emissions Breakdown</h3>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={breakdownData} layout="vertical" margin={{ left: 0, right: 30 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e5e7eb" />
                    <XAxis type="number" hide />
                    <YAxis 
                      dataKey="name" 
                      type="category" 
                      width={100} 
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#6b7280', fontSize: 14 }}
                    />
                    <Tooltip 
                      cursor={{fill: 'transparent'}}
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    />
                    <Bar dataKey="value" radius={[0, 8, 8, 0]} barSize={32}>
                      {breakdownData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, scale: 0.95 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Card className="p-6 border-border/50 shadow-lg flex flex-col h-full">
              <h3 className="font-semibold text-lg mb-6">Categories</h3>
              <div className="grid grid-cols-2 gap-4 flex-1">
                {breakdownData.map((item) => (
                  <div key={item.name} className="bg-muted/30 p-4 rounded-2xl flex flex-col justify-center items-center text-center hover:bg-muted/60 transition-colors">
                    <div className="p-3 rounded-full mb-3" style={{ backgroundColor: `${item.color}20` }}>
                      <item.icon className="w-6 h-6" style={{ color: item.color }} />
                    </div>
                    <span className="font-medium text-foreground">{item.name}</span>
                    <span className="text-2xl font-bold font-display mt-1" style={{ color: item.color }}>{item.value}</span>
                    <span className="text-xs text-muted-foreground">kg CO₂</span>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
