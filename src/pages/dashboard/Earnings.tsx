import { useEffect, useState } from "react";
import { DollarSign, TrendingUp, Calendar, CreditCard, ArrowUpRight, ArrowDownRight, Clock, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

interface Transaction {
  id: string;
  type: "earning";
  description: string;
  amount: number;
  date: string;
  status: string;
}

const Earnings = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    if (user) {
      fetchEarnings();
    }
  }, [user]);

  const fetchEarnings = async () => {
    if (!user) return;

    // Fetch approved submissions as transactions
    const { data: subs } = await supabase
      .from("submissions")
      .select("*")
      .eq("creator_id", user.id)
      .in("status", ["approved", "trending", "pending"])
      .order("created_at", { ascending: false });

    if (subs && subs.length > 0) {
      // Get campaign titles
      const campaignIds = [...new Set(subs.map(s => s.campaign_id))];
      const { data: campaignData } = await supabase
        .from("campaigns")
        .select("id, title, fixed_reward")
        .in("id", campaignIds);

      const campaignMap = Object.fromEntries(
        (campaignData || []).map(c => [c.id, { title: c.title, fixed_reward: c.fixed_reward }])
      );

      const txns: Transaction[] = subs.map(s => ({
        id: s.id,
        type: "earning" as const,
        description: `${campaignMap[s.campaign_id]?.title || "Campaign"} - ${s.status === "trending" ? "Trending Bonus" : "Approved"}`,
        amount: (campaignMap[s.campaign_id]?.fixed_reward || 0) + (s.bonus_amount || 0),
        date: new Date(s.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
        status: s.status === "pending" ? "pending" : "completed",
      }));

      setTransactions(txns);
    }

    setLoading(false);
  };

  const totalEarnings = transactions.filter(t => t.status === "completed").reduce((sum, t) => sum + t.amount, 0);
  const pendingEarnings = transactions.filter(t => t.status === "pending").reduce((sum, t) => sum + t.amount, 0);
  const availableBalance = totalEarnings;

  // Group by month for chart
  const earningsByMonth = transactions.reduce((acc, t) => {
    const month = new Date(t.date).toLocaleDateString("en-US", { month: "short" });
    if (!acc[month]) acc[month] = 0;
    if (t.status === "completed") acc[month] += t.amount;
    return acc;
  }, {} as Record<string, number>);

  const chartData = Object.entries(earningsByMonth).slice(-6).map(([month, amount]) => ({ month, amount }));

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-display tracking-wide text-foreground">
            <span className="text-primary">Earnings</span> & Payouts
          </h1>
          <p className="text-muted-foreground mt-1">Track your rewards and manage withdrawals</p>
        </div>
        <Button variant="neon" className="gap-2" disabled={availableBalance === 0}>
          <CreditCard className="w-4 h-4" />
          Withdraw Funds
        </Button>
      </motion.div>

      {/* Balance Cards */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        <div className="cyber-card p-6 border-primary/30">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-muted-foreground">Available Balance</span>
            <DollarSign className="w-5 h-5 text-primary" />
          </div>
          <p className="text-4xl font-display text-primary">${availableBalance}</p>
          <p className="text-xs text-muted-foreground mt-2">Ready to withdraw</p>
        </div>
        
        <div className="cyber-card p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-muted-foreground">Pending Earnings</span>
            <Clock className="w-5 h-5 text-yellow-400" />
          </div>
          <p className="text-4xl font-display text-yellow-400">${pendingEarnings}</p>
          <p className="text-xs text-muted-foreground mt-2">Processing</p>
        </div>
        
        <div className="cyber-card p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-muted-foreground">Total Earned</span>
            <TrendingUp className="w-5 h-5 text-foreground" />
          </div>
          <p className="text-4xl font-display text-foreground">${totalEarnings + pendingEarnings}</p>
          <p className="text-xs text-muted-foreground mt-2">All time</p>
        </div>
      </motion.div>

      {/* Chart & Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Earnings Chart */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 cyber-card p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-display tracking-wide text-foreground">Earnings Overview</h2>
          </div>
          
          {chartData.length > 0 ? (
            <div className="flex items-end justify-between h-48 gap-4 px-4">
              {chartData.map((item, index) => {
                const maxAmount = Math.max(...chartData.map(e => e.amount), 1);
                const height = (item.amount / maxAmount) * 100;
                
                return (
                  <div key={item.month} className="flex-1 flex flex-col items-center gap-2">
                    <span className="text-xs text-muted-foreground">${item.amount}</span>
                    <motion.div 
                      initial={{ height: 0 }}
                      animate={{ height: `${height}%` }}
                      transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                      className="w-full bg-gradient-to-t from-primary to-primary/50 rounded-t-lg relative group cursor-pointer min-h-[4px]"
                    >
                      <div className="absolute inset-0 bg-primary/30 opacity-0 group-hover:opacity-100 transition-opacity rounded-t-lg" />
                    </motion.div>
                    <span className="text-xs text-muted-foreground">{item.month}</span>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="h-48 flex items-center justify-center text-muted-foreground">
              No earnings data yet
            </div>
          )}
        </motion.div>

        {/* Payment Methods */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="cyber-card p-6"
        >
          <h2 className="text-xl font-display tracking-wide text-foreground mb-6">Payment Methods</h2>
          
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 rounded-lg bg-muted/50 border border-border hover:border-primary/30 transition-colors cursor-pointer">
              <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                <span className="text-blue-400 font-bold text-sm">PP</span>
              </div>
              <div className="flex-1">
                <p className="font-medium text-foreground">PayPal</p>
                <p className="text-xs text-muted-foreground">Not connected</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 p-4 rounded-lg bg-muted/50 hover:border-primary/30 border border-transparent transition-colors cursor-pointer">
              <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
                <span className="text-purple-400 font-bold text-sm">UPI</span>
              </div>
              <div className="flex-1">
                <p className="font-medium text-foreground">UPI</p>
                <p className="text-xs text-muted-foreground">Not connected</p>
              </div>
            </div>
          </div>
          
          <Button variant="cyber" className="w-full mt-4">
            Add Payment Method
          </Button>
        </motion.div>
      </div>

      {/* Transaction History */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="cyber-card p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-display tracking-wide text-foreground">Transaction History</h2>
          <Button variant="cyber" size="sm">Export CSV</Button>
        </div>
        
        {transactions.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            No transactions yet. Start submitting clips to earn rewards!
          </div>
        ) : (
          <div className="space-y-3">
            {transactions.map((transaction, index) => (
              <motion.div
                key={transaction.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.05 }}
                className="flex items-center gap-4 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
              >
                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-primary/20">
                  <ArrowDownRight className="w-5 h-5 text-primary" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground truncate">{transaction.description}</p>
                  <p className="text-xs text-muted-foreground">{transaction.date}</p>
                </div>
                
                <Badge 
                  variant="outline" 
                  className={transaction.status === "completed" 
                    ? "border-primary/50 text-primary" 
                    : "border-yellow-500/50 text-yellow-400"
                  }
                >
                  {transaction.status}
                </Badge>
                
                <p className="text-lg font-display min-w-[80px] text-right text-primary">
                  +${transaction.amount}
                </p>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default Earnings;
