import { useEffect, useState } from "react";
import { Search, Filter, DollarSign, CreditCard, Clock, CheckCircle, ArrowUpRight, Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import StatCard from "@/components/dashboard/StatCard";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

interface Payout {
  id: string;
  creator_id: string;
  creator_name: string;
  campaign_id: string;
  campaign_title: string;
  amount: number;
  type: string;
  status: string;
  date: string;
}

const BrandPayouts = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [payouts, setPayouts] = useState<Payout[]>([]);
  const [stats, setStats] = useState({
    totalPaid: 0,
    pending: 0,
    pendingCount: 0,
  });

  useEffect(() => {
    if (user) {
      fetchPayouts();
    }
  }, [user]);

  const fetchPayouts = async () => {
    if (!user) return;

    // Get campaigns
    const { data: campaigns } = await supabase
      .from("campaigns")
      .select("id, title, fixed_reward, reward_type")
      .eq("brand_id", user.id);

    if (!campaigns || campaigns.length === 0) {
      setLoading(false);
      return;
    }

    const campaignIds = campaigns.map(c => c.id);
    const campaignMap = Object.fromEntries(campaigns.map(c => [c.id, { title: c.title, fixed_reward: c.fixed_reward, reward_type: c.reward_type }]));

    // Get all submissions (these represent payouts)
    const { data: submissions } = await supabase
      .from("submissions")
      .select("*")
      .in("campaign_id", campaignIds)
      .order("created_at", { ascending: false });

    if (submissions && submissions.length > 0) {
      // Get creator names
      const creatorIds = [...new Set(submissions.map(s => s.creator_id))];
      const { data: profiles } = await supabase
        .from("profiles")
        .select("user_id, display_name")
        .in("user_id", creatorIds);

      const profileMap = Object.fromEntries(
        (profiles || []).map(p => [p.user_id, p.display_name || "Creator"])
      );

      const payoutsList: Payout[] = submissions.map(s => {
        const campaign = campaignMap[s.campaign_id];
        const isPaid = s.status === "approved" || s.status === "trending";
        return {
          id: s.id,
          creator_id: s.creator_id,
          creator_name: profileMap[s.creator_id] || "Creator",
          campaign_id: s.campaign_id,
          campaign_title: campaign?.title || "Campaign",
          amount: (campaign?.fixed_reward || 0) + (s.bonus_amount || 0),
          type: campaign?.reward_type || "fixed",
          status: isPaid ? "completed" : s.status === "pending" ? "pending" : "rejected",
          date: new Date(s.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
        };
      }).filter(p => p.status !== "rejected");

      setPayouts(payoutsList);

      // Calculate stats
      const totalPaid = payoutsList.filter(p => p.status === "completed").reduce((sum, p) => sum + p.amount, 0);
      const pending = payoutsList.filter(p => p.status === "pending").reduce((sum, p) => sum + p.amount, 0);
      const pendingCount = payoutsList.filter(p => p.status === "pending").length;

      setStats({ totalPaid, pending, pendingCount });
    }

    setLoading(false);
  };

  const pendingPayouts = payouts.filter(p => p.status === "pending");
  const completedPayouts = payouts.filter(p => p.status === "completed");

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 text-accent animate-spin" />
      </div>
    );
  }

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
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={DollarSign}
          label="Total Budget"
          value={`$${stats.totalPaid + stats.pending}`}
          change="All campaigns"
          changeType="neutral"
        />
        <StatCard
          icon={ArrowUpRight}
          label="Total Paid"
          value={`$${stats.totalPaid}`}
          change="Approved submissions"
          changeType="positive"
        />
        <StatCard
          icon={Clock}
          label="Pending"
          value={`$${stats.pending}`}
          change={`${stats.pendingCount} payouts`}
          changeType="neutral"
        />
        <StatCard
          icon={CreditCard}
          label="Completed"
          value={completedPayouts.length.toString()}
          change="Payouts"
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
          {pendingPayouts.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No pending payouts
            </div>
          ) : (
            <div className="space-y-4">
              {pendingPayouts.slice(0, 3).map((payout) => (
                <div key={payout.id} className="p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                        <span className="text-accent font-bold text-sm">
                          {payout.creator_name.slice(0, 2).toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{payout.creator_name}</p>
                        <p className="text-xs text-muted-foreground">{payout.campaign_title}</p>
                      </div>
                    </div>
                    <p className="text-lg font-bold text-accent">${payout.amount}</p>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">Awaiting review</p>
                  <div className="flex gap-2">
                    <Button variant="cyber" size="sm" className="flex-1" asChild>
                      <a href="/brand/submissions">Review</a>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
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
            </div>
          </div>

          {completedPayouts.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No completed payouts yet
            </div>
          ) : (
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
                  {completedPayouts.map((payout) => (
                    <tr key={payout.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                            <span className="text-accent font-bold text-xs">
                              {payout.creator_name.slice(0, 2).toUpperCase()}
                            </span>
                          </div>
                          <span className="font-medium text-foreground">{payout.creator_name}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-muted-foreground truncate max-w-[150px]">{payout.campaign_title}</td>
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
                      <td className="py-3 px-4 font-semibold text-foreground">${payout.amount}</td>
                      <td className="py-3 px-4">
                        <Badge 
                          variant="outline"
                          className="border-accent/50 text-accent bg-accent/10"
                        >
                          <CheckCircle className="w-3 h-3 mr-1" />
                          completed
                        </Badge>
                      </td>
                      <td className="py-3 px-4 text-muted-foreground">{payout.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BrandPayouts;
