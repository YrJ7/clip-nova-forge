import { Search, Filter, DollarSign, CreditCard, Clock, CheckCircle, ArrowUpRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import StatCard from "@/components/dashboard/StatCard";

const payoutHistory = [
  { id: 1, creator: "@gaming_pro", campaign: "Summer Challenge 2024", amount: "$250", type: "contest", status: "completed", date: "Nov 25, 2024" },
  { id: 2, creator: "@tech_sarah", campaign: "Product Launch", amount: "$100", type: "fixed", status: "completed", date: "Nov 24, 2024" },
  { id: 3, creator: "@lifestyle_max", campaign: "Summer Challenge 2024", amount: "$500", type: "viral", status: "pending", date: "Nov 23, 2024" },
  { id: 4, creator: "@fitness_jane", campaign: "Workout Series", amount: "$75", type: "fixed", status: "processing", date: "Nov 22, 2024" },
  { id: 5, creator: "@foodie_mike", campaign: "Holiday Special", amount: "$300", type: "contest", status: "completed", date: "Nov 20, 2024" },
];

const pendingPayouts = [
  { id: 1, creator: "@lifestyle_max", amount: "$500", campaign: "Summer Challenge 2024", reason: "1st Place Winner" },
  { id: 2, creator: "@gaming_pro", amount: "$200", campaign: "Summer Challenge 2024", reason: "Viral Bonus (250K+ views)" },
  { id: 3, creator: "@new_creator", amount: "$50", campaign: "Product Launch", reason: "Fixed Reward" },
];

const BrandPayouts = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display tracking-wide text-foreground">Payouts</h1>
          <p className="text-muted-foreground mt-1">Manage creator rewards and payments</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Export
          </Button>
          <Button variant="neon" className="gap-2 bg-accent hover:bg-accent/90">
            <CreditCard className="w-4 h-4" />
            Add Credits
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={DollarSign}
          label="Total Budget"
          value="$15,000"
          change="This quarter"
          changeType="neutral"
        />
        <StatCard
          icon={ArrowUpRight}
          label="Total Paid"
          value="$8,500"
          change="56.7%"
          changeType="positive"
        />
        <StatCard
          icon={Clock}
          label="Pending"
          value="$750"
          change="3 payouts"
          changeType="neutral"
        />
        <StatCard
          icon={CreditCard}
          label="Available Balance"
          value="$5,750"
          change="Ready to use"
          changeType="positive"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pending Payouts */}
        <div className="cyber-card p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-display tracking-wide text-foreground">Pending Approval</h2>
            <Badge variant="outline" className="border-yellow-500/50 text-yellow-400 bg-yellow-500/10">
              {pendingPayouts.length} pending
            </Badge>
          </div>
          <div className="space-y-4">
            {pendingPayouts.map((payout) => (
              <div key={payout.id} className="p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                      <span className="text-accent font-bold text-sm">
                        {payout.creator.slice(1, 3).toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{payout.creator}</p>
                      <p className="text-xs text-muted-foreground">{payout.campaign}</p>
                    </div>
                  </div>
                  <p className="text-lg font-bold text-accent">{payout.amount}</p>
                </div>
                <p className="text-sm text-muted-foreground mb-3">{payout.reason}</p>
                <div className="flex gap-2">
                  <Button variant="neon" size="sm" className="flex-1 bg-accent hover:bg-accent/90">Approve</Button>
                  <Button variant="outline" size="sm" className="flex-1">Reject</Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Payout History */}
        <div className="cyber-card p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-display tracking-wide text-foreground">Payout History</h2>
            <div className="flex gap-2">
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Search..." className="pl-10 bg-muted border-border h-9" />
              </div>
              <Button variant="outline" size="sm" className="gap-2">
                <Filter className="w-4 h-4" />
                Filter
              </Button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Creator</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Campaign</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Type</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Amount</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Date</th>
                </tr>
              </thead>
              <tbody>
                {payoutHistory.map((payout) => (
                  <tr key={payout.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                          <span className="text-accent font-bold text-xs">
                            {payout.creator.slice(1, 3).toUpperCase()}
                          </span>
                        </div>
                        <span className="font-medium text-foreground">{payout.creator}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-muted-foreground">{payout.campaign}</td>
                    <td className="py-3 px-4">
                      <Badge 
                        variant="outline"
                        className={
                          payout.type === "fixed" ? "border-blue-500/50 text-blue-400 bg-blue-500/10" :
                          payout.type === "contest" ? "border-purple-500/50 text-purple-400 bg-purple-500/10" :
                          "border-accent/50 text-accent bg-accent/10"
                        }
                      >
                        {payout.type}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 font-semibold text-foreground">{payout.amount}</td>
                    <td className="py-3 px-4">
                      <Badge 
                        variant="outline"
                        className={
                          payout.status === "completed" ? "border-accent/50 text-accent bg-accent/10" :
                          payout.status === "pending" ? "border-yellow-500/50 text-yellow-400 bg-yellow-500/10" :
                          "border-blue-500/50 text-blue-400 bg-blue-500/10"
                        }
                      >
                        {payout.status === "completed" && <CheckCircle className="w-3 h-3 mr-1" />}
                        {payout.status === "processing" && <Clock className="w-3 h-3 mr-1" />}
                        {payout.status}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-muted-foreground">{payout.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrandPayouts;
