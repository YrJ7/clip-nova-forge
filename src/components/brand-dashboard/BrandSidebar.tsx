import { 
  LayoutDashboard, 
  Megaphone, 
  FileVideo, 
  CreditCard, 
  BarChart3, 
  Settings,
  LogOut,
  Zap
} from "lucide-react";
import { NavLink } from "@/components/NavLink";

const menuItems = [
  { icon: LayoutDashboard, label: "Overview", path: "/brand" },
  { icon: Megaphone, label: "My Campaigns", path: "/brand/campaigns" },
  { icon: FileVideo, label: "Submissions", path: "/brand/submissions" },
  { icon: CreditCard, label: "Payouts", path: "/brand/payouts" },
  { icon: BarChart3, label: "Analytics", path: "/brand/analytics" },
  { icon: Settings, label: "Settings", path: "/brand/settings" },
];

const BrandSidebar = () => {
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-card border-r border-border flex flex-col z-50">
      {/* Logo */}
      <div className="p-6 border-b border-border">
        <NavLink to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
            <Zap className="w-6 h-6 text-accent-foreground" />
          </div>
          <div>
            <span className="font-display text-xl tracking-wider text-foreground">TRENDIT</span>
            <span className="block text-xs text-accent font-medium">BRAND</span>
          </div>
        </NavLink>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.path === "/brand"}
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-200 group"
                activeClassName="bg-accent/10 text-accent border border-accent/30"
              >
                <item.icon className="w-5 h-5 group-hover:text-accent transition-colors" />
                <span className="font-medium">{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* User Section */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
            <span className="text-accent font-bold">AB</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground truncate">Acme Brand</p>
            <p className="text-xs text-muted-foreground">Business Account</p>
          </div>
        </div>
        <button className="flex items-center gap-2 text-muted-foreground hover:text-destructive transition-colors w-full px-4 py-2 rounded-lg hover:bg-destructive/10">
          <LogOut className="w-4 h-4" />
          <span className="text-sm">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default BrandSidebar;
