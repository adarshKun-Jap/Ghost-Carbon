import { Link, useLocation } from "wouter";
import { Leaf, User, Scan, BarChart3, LogOut } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { logout } = useAuth();

  const isActive = (path: string) => location === path;

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      {/* Mobile Header */}
      <div className="md:hidden p-4 flex justify-between items-center bg-card border-b sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="bg-primary/10 p-2 rounded-xl">
            <Leaf className="w-5 h-5 text-primary" />
          </div>
          <span className="font-display font-bold text-lg tracking-tight">GhostCarbon</span>
        </div>
        <Button variant="ghost" size="icon" onClick={() => logout()}>
          <LogOut className="w-5 h-5" />
        </Button>
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 flex-col fixed inset-y-0 z-50 bg-card border-r px-4 py-6">
        <div className="flex items-center gap-3 px-2 mb-10">
          <div className="bg-gradient-to-br from-primary to-accent p-2.5 rounded-xl shadow-lg shadow-primary/20">
            <Leaf className="w-6 h-6 text-white" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight">GhostCarbon</span>
        </div>

        <nav className="space-y-2 flex-1">
          <Link href="/">
            <div className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 cursor-pointer ${
              isActive("/") 
                ? "bg-primary/10 text-primary font-medium" 
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}>
              <BarChart3 className="w-5 h-5" />
              <span>Dashboard</span>
            </div>
          </Link>
          
          <Link href="/scanner">
            <div className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 cursor-pointer ${
              isActive("/scanner") 
                ? "bg-primary/10 text-primary font-medium" 
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}>
              <Scan className="w-5 h-5" />
              <span>AR Scanner</span>
            </div>
          </Link>
        </nav>

        <div className="mt-auto pt-6 border-t">
           <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:text-destructive" onClick={() => logout()}>
            <LogOut className="w-5 h-5" />
            <span>Sign Out</span>
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 pb-20 md:pb-8">
        <div className="max-w-7xl mx-auto p-4 md:p-8">
          {children}
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t p-2 flex justify-around z-50 pb-safe">
        <Link href="/">
          <div className={`flex flex-col items-center p-2 rounded-lg transition-colors cursor-pointer ${
            isActive("/") ? "text-primary" : "text-muted-foreground"
          }`}>
            <BarChart3 className="w-6 h-6 mb-1" />
            <span className="text-[10px] font-medium">Dashboard</span>
          </div>
        </Link>
        <Link href="/scanner">
          <div className={`flex flex-col items-center p-2 rounded-lg transition-colors cursor-pointer ${
            isActive("/scanner") ? "text-primary" : "text-muted-foreground"
          }`}>
            <Scan className="w-6 h-6 mb-1" />
            <span className="text-[10px] font-medium">Scanner</span>
          </div>
        </Link>
      </nav>
    </div>
  );
}
