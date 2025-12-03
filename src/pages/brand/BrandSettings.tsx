import { useState } from "react";
import { Building2, Globe, Link2, CreditCard, Bell, Shield, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";

const BrandSettings = () => {
  const [notifications, setNotifications] = useState({
    newSubmissions: true,
    viralAlerts: true,
    payoutReminders: true,
    weeklyReports: false,
  });

  return (
    <div className="space-y-8 max-w-4xl">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-display tracking-wide text-foreground">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your brand profile and preferences</p>
      </div>

      {/* Brand Profile */}
      <div className="cyber-card p-6">
        <div className="flex items-center gap-3 mb-6">
          <Building2 className="w-5 h-5 text-accent" />
          <h2 className="text-xl font-display tracking-wide text-foreground">Brand Profile</h2>
        </div>

        <div className="space-y-6">
          {/* Logo */}
          <div className="flex items-start gap-6">
            <div className="w-24 h-24 rounded-xl bg-accent/20 flex items-center justify-center">
              <span className="text-3xl font-bold text-accent">AB</span>
            </div>
            <div className="flex-1">
              <label className="text-sm font-medium text-foreground">Brand Logo</label>
              <p className="text-sm text-muted-foreground mb-3">Recommended size: 200x200px</p>
              <Button variant="outline" className="gap-2">
                <Upload className="w-4 h-4" />
                Upload Logo
              </Button>
            </div>
          </div>

          {/* Brand Name */}
          <div>
            <label className="text-sm font-medium text-foreground">Brand Name</label>
            <Input defaultValue="Acme Brand" className="mt-1 bg-muted border-border" />
          </div>

          {/* Industry */}
          <div>
            <label className="text-sm font-medium text-foreground">Industry Category</label>
            <Input defaultValue="Gaming & Technology" className="mt-1 bg-muted border-border" />
          </div>

          {/* Description */}
          <div>
            <label className="text-sm font-medium text-foreground">Brand Description</label>
            <Textarea 
              defaultValue="Leading gaming peripherals brand creating innovative products for gamers worldwide."
              className="mt-1 bg-muted border-border min-h-[100px]"
            />
          </div>

          {/* Website */}
          <div>
            <label className="text-sm font-medium text-foreground">Website</label>
            <div className="relative mt-1">
              <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input defaultValue="https://acmebrand.com" className="pl-10 bg-muted border-border" />
            </div>
          </div>
        </div>
      </div>

      {/* Social Links */}
      <div className="cyber-card p-6">
        <div className="flex items-center gap-3 mb-6">
          <Link2 className="w-5 h-5 text-accent" />
          <h2 className="text-xl font-display tracking-wide text-foreground">Social Links</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-foreground">TikTok</label>
            <Input defaultValue="@acmebrand" className="mt-1 bg-muted border-border" />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground">Instagram</label>
            <Input defaultValue="@acmebrand" className="mt-1 bg-muted border-border" />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground">YouTube</label>
            <Input defaultValue="AcmeBrandOfficial" className="mt-1 bg-muted border-border" />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground">X (Twitter)</label>
            <Input defaultValue="@acmebrand" className="mt-1 bg-muted border-border" />
          </div>
        </div>
      </div>

      {/* Billing */}
      <div className="cyber-card p-6">
        <div className="flex items-center gap-3 mb-6">
          <CreditCard className="w-5 h-5 text-accent" />
          <h2 className="text-xl font-display tracking-wide text-foreground">Billing & Credits</h2>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
            <div>
              <p className="font-medium text-foreground">Current Balance</p>
              <p className="text-sm text-muted-foreground">Available for payouts</p>
            </div>
            <p className="text-3xl font-display text-accent">$5,750</p>
          </div>

          <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
            <div>
              <p className="font-medium text-foreground">Payment Method</p>
              <p className="text-sm text-muted-foreground">Visa ending in 4242</p>
            </div>
            <Button variant="outline" size="sm">Change</Button>
          </div>

          <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
            <div>
              <p className="font-medium text-foreground">Billing Plan</p>
              <div className="flex items-center gap-2 mt-1">
                <Badge className="bg-accent text-accent-foreground">Pro Plan</Badge>
                <span className="text-sm text-muted-foreground">$299/month</span>
              </div>
            </div>
            <Button variant="outline" size="sm">Upgrade</Button>
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="cyber-card p-6">
        <div className="flex items-center gap-3 mb-6">
          <Bell className="w-5 h-5 text-accent" />
          <h2 className="text-xl font-display tracking-wide text-foreground">Notifications</h2>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
            <div>
              <p className="font-medium text-foreground">New Submissions</p>
              <p className="text-sm text-muted-foreground">Get notified when creators submit content</p>
            </div>
            <Switch 
              checked={notifications.newSubmissions} 
              onCheckedChange={(checked) => setNotifications({...notifications, newSubmissions: checked})}
            />
          </div>

          <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
            <div>
              <p className="font-medium text-foreground">Viral Alerts</p>
              <p className="text-sm text-muted-foreground">Alert when content hits viral thresholds</p>
            </div>
            <Switch 
              checked={notifications.viralAlerts} 
              onCheckedChange={(checked) => setNotifications({...notifications, viralAlerts: checked})}
            />
          </div>

          <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
            <div>
              <p className="font-medium text-foreground">Payout Reminders</p>
              <p className="text-sm text-muted-foreground">Remind about pending payouts</p>
            </div>
            <Switch 
              checked={notifications.payoutReminders} 
              onCheckedChange={(checked) => setNotifications({...notifications, payoutReminders: checked})}
            />
          </div>

          <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
            <div>
              <p className="font-medium text-foreground">Weekly Reports</p>
              <p className="text-sm text-muted-foreground">Receive weekly performance summaries</p>
            </div>
            <Switch 
              checked={notifications.weeklyReports} 
              onCheckedChange={(checked) => setNotifications({...notifications, weeklyReports: checked})}
            />
          </div>
        </div>
      </div>

      {/* Security */}
      <div className="cyber-card p-6">
        <div className="flex items-center gap-3 mb-6">
          <Shield className="w-5 h-5 text-accent" />
          <h2 className="text-xl font-display tracking-wide text-foreground">Security</h2>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-foreground">Email Address</label>
            <Input defaultValue="brand@acmebrand.com" className="mt-1 bg-muted border-border" />
          </div>

          <div>
            <label className="text-sm font-medium text-foreground">Password</label>
            <div className="flex gap-3 mt-1">
              <Input type="password" defaultValue="••••••••••••" className="bg-muted border-border" />
              <Button variant="outline">Change</Button>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
            <div>
              <p className="font-medium text-foreground">Two-Factor Authentication</p>
              <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
            </div>
            <Button variant="cyber" size="sm">Enable</Button>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end gap-3">
        <Button variant="outline">Cancel</Button>
        <Button variant="neon" className="bg-accent hover:bg-accent/90">Save Changes</Button>
      </div>
    </div>
  );
};

export default BrandSettings;
