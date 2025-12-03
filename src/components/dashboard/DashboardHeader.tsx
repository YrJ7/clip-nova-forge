import { Bell, Search, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const DashboardHeader = () => {
  return (
    <header className="sticky top-0 z-40 h-16 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="flex items-center justify-between h-full px-6">
        {/* Search */}
        <div className="relative w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search campaigns, creators..." 
            className="pl-10 bg-muted border-border focus:border-primary"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <Button variant="neon" size="sm" className="gap-2">
            <Plus className="w-4 h-4" />
            Submit Clip
          </Button>
          
          <button className="relative p-2 rounded-lg hover:bg-muted transition-colors">
            <Bell className="w-5 h-5 text-muted-foreground" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full animate-pulse" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
