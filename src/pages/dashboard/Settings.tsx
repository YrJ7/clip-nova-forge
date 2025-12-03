import { useState } from "react";
import { User, Link2, Bell, Shield, Palette, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

const tabs = [
  { id: "profile", label: "Profile", icon: User },
  { id: "socials", label: "Connected Accounts", icon: Link2 },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "privacy", label: "Privacy", icon: Shield },
];

const socialAccounts = [
  { name: "TikTok", handle: "@johndoe_creator", connected: true, followers: "45.2K" },
  { name: "Instagram", handle: "@johndoe", connected: true, followers: "32.1K" },
  { name: "YouTube", handle: "JohnDoeCreator", connected: true, followers: "18.5K" },
  { name: "X (Twitter)", handle: null, connected: false, followers: null },
];

const Settings = () => {
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-display tracking-wide text-foreground">
          <span className="text-primary">Settings</span>
        </h1>
        <p className="text-muted-foreground mt-1">Manage your account and preferences</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar Tabs */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="cyber-card p-4 h-fit"
        >
          <nav className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  activeTab === tab.id
                    ? "bg-primary/20 text-primary border border-primary/30"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <tab.icon className="w-5 h-5" />
                <span className="font-medium">{tab.label}</span>
              </button>
            ))}
          </nav>
        </motion.div>

        {/* Content Area */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-3 cyber-card p-6"
        >
          {/* Profile Settings */}
          {activeTab === "profile" && (
            <div className="space-y-6">
              <h2 className="text-xl font-display tracking-wide text-foreground">Profile Information</h2>
              
              {/* Avatar */}
              <div className="flex items-center gap-6">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <span className="text-3xl font-bold text-primary-foreground">JD</span>
                </div>
                <div>
                  <Button variant="cyber" size="sm">Upload Photo</Button>
                  <p className="text-xs text-muted-foreground mt-2">JPG, PNG or GIF. Max 2MB.</p>
                </div>
              </div>

              {/* Form Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="username">Username</Label>
                  <Input id="username" defaultValue="johndoe_creator" className="bg-background" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" defaultValue="john.doe@email.com" className="bg-background" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" defaultValue="John" className="bg-background" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" defaultValue="Doe" className="bg-background" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                <textarea 
                  id="bio"
                  rows={3}
                  defaultValue="Creator | Gamer | Tech Enthusiast 🎮"
                  className="w-full px-3 py-2 rounded-md border border-input bg-background text-foreground resize-none focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>

              <div className="space-y-2">
                <Label>Category/Niche</Label>
                <div className="flex flex-wrap gap-2">
                  {["Gaming", "Tech", "Lifestyle"].map((cat) => (
                    <Badge key={cat} className="bg-primary/20 text-primary cursor-pointer hover:bg-primary/30">
                      {cat} ✕
                    </Badge>
                  ))}
                  <Badge variant="outline" className="cursor-pointer hover:border-primary">
                    + Add
                  </Badge>
                </div>
              </div>

              <Button variant="neon" className="gap-2">
                <Save className="w-4 h-4" />
                Save Changes
              </Button>
            </div>
          )}

          {/* Connected Accounts */}
          {activeTab === "socials" && (
            <div className="space-y-6">
              <h2 className="text-xl font-display tracking-wide text-foreground">Connected Accounts</h2>
              <p className="text-muted-foreground">Link your social accounts to auto-fetch stats and enable submissions</p>
              
              <div className="space-y-4">
                {socialAccounts.map((account) => (
                  <div 
                    key={account.name}
                    className="flex items-center gap-4 p-4 rounded-lg bg-muted/30 border border-border"
                  >
                    <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center">
                      <span className="font-bold text-foreground">{account.name.charAt(0)}</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-foreground">{account.name}</p>
                      {account.connected ? (
                        <p className="text-sm text-muted-foreground">
                          {account.handle} • {account.followers} followers
                        </p>
                      ) : (
                        <p className="text-sm text-muted-foreground">Not connected</p>
                      )}
                    </div>
                    {account.connected ? (
                      <div className="flex items-center gap-2">
                        <Badge className="bg-primary/20 text-primary">Connected</Badge>
                        <Button variant="ghost" size="sm">Disconnect</Button>
                      </div>
                    ) : (
                      <Button variant="neon" size="sm">Connect</Button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Notifications */}
          {activeTab === "notifications" && (
            <div className="space-y-6">
              <h2 className="text-xl font-display tracking-wide text-foreground">Notification Preferences</h2>
              
              <div className="space-y-4">
                {[
                  { label: "New campaign matches", description: "Get notified when campaigns match your niche" },
                  { label: "Submission updates", description: "Updates on your clip submissions" },
                  { label: "Earnings notifications", description: "When you receive rewards or payouts" },
                  { label: "Leaderboard changes", description: "When your ranking changes in campaigns" },
                  { label: "Marketing emails", description: "Tips, news, and platform updates" },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-muted/30">
                    <div>
                      <p className="font-medium text-foreground">{item.label}</p>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                    <Switch defaultChecked={index < 4} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Privacy */}
          {activeTab === "privacy" && (
            <div className="space-y-6">
              <h2 className="text-xl font-display tracking-wide text-foreground">Privacy Settings</h2>
              
              <div className="space-y-4">
                {[
                  { label: "Show profile publicly", description: "Allow others to view your profile and stats" },
                  { label: "Show earnings", description: "Display earnings on your public profile" },
                  { label: "Allow brand contact", description: "Let brands reach out to you directly" },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-muted/30">
                    <div>
                      <p className="font-medium text-foreground">{item.label}</p>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                    <Switch defaultChecked={index !== 1} />
                  </div>
                ))}
              </div>

              <div className="pt-6 border-t border-border">
                <h3 className="font-medium text-foreground mb-4">Danger Zone</h3>
                <div className="flex items-center justify-between p-4 rounded-lg border border-destructive/30 bg-destructive/5">
                  <div>
                    <p className="font-medium text-foreground">Delete Account</p>
                    <p className="text-sm text-muted-foreground">Permanently delete your account and all data</p>
                  </div>
                  <Button variant="destructive" size="sm">Delete Account</Button>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Settings;
