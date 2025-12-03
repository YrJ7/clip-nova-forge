import { DollarSign, TrendingUp, Calendar, CreditCard, ArrowUpRight, ArrowDownRight, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import StatCard from "@/components/dashboard/StatCard";
import { motion } from "framer-motion";

const transactions = [
  { id: 1, type: "earning", description: "RedBull Gaming Challenge - Winner", amount: 150, date: "Dec 1, 2024", status: "completed" },
  { id: 2, type: "earning", description: "HelloFresh Quick Recipes - Approved", amount: 75, date: "Nov 28, 2024", status: "completed" },
  { id: 3, type: "withdrawal", description: "PayPal Withdrawal", amount: -200, date: "Nov 25, 2024", status: "completed" },
  { id: 4, type: "earning", description: "Samsung Galaxy Launch - Viral Bonus", amount: 100, date: "Nov 22, 2024", status: "completed" },
  { id: 5, type: "earning", description: "Nike Run Club - Fixed Reward", amount: 50, date: "Nov 20, 2024", status: "pending" },
  { id: 6, type: "earning", description: "Monster Energy Challenge", amount: 25, date: "Nov 18, 2024", status: "completed" },
];

const earningsByMonth = [
  { month: "Jul", amount: 320 },
  { month: "Aug", amount: 450 },
  { month: "Sep", amount: 380 },
  { month: "Oct", amount: 620 },
  { month: "Nov", amount: 580 },
  { month: "Dec", amount: 275 },
];

const Earnings = () => {
  const totalEarnings = transactions.filter(t => t.type === "earning").reduce((sum, t) => sum + t.amount, 0);
  const pendingEarnings = transactions.filter(t => t.status === "pending").reduce((sum, t) => sum + t.amount, 0);
  const availableBalance = totalEarnings - Math.abs(transactions.filter(t => t.type === "withdrawal").reduce((sum, t) => sum + t.amount, 0)) - pendingEarnings;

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
        <Button variant="neon" className="gap-2">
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
          <p className="text-4xl font-display text-foreground">${totalEarnings}</p>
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
            <div className="flex gap-2">
              <Button variant="cyber" size="sm">6M</Button>
              <Button variant="ghost" size="sm">1Y</Button>
              <Button variant="ghost" size="sm">All</Button>
            </div>
          </div>
          
          {/* Simple Bar Chart */}
          <div className="flex items-end justify-between h-48 gap-4 px-4">
            {earningsByMonth.map((item, index) => {
              const maxAmount = Math.max(...earningsByMonth.map(e => e.amount));
              const height = (item.amount / maxAmount) * 100;
              
              return (
                <div key={item.month} className="flex-1 flex flex-col items-center gap-2">
                  <span className="text-xs text-muted-foreground">${item.amount}</span>
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                    className="w-full bg-gradient-to-t from-primary to-primary/50 rounded-t-lg relative group cursor-pointer"
                  >
                    <div className="absolute inset-0 bg-primary/30 opacity-0 group-hover:opacity-100 transition-opacity rounded-t-lg" />
                  </motion.div>
                  <span className="text-xs text-muted-foreground">{item.month}</span>
                </div>
              );
            })}
          </div>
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
            <div className="flex items-center gap-4 p-4 rounded-lg bg-muted/50 border border-primary/30">
              <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                <span className="text-blue-400 font-bold text-sm">PP</span>
              </div>
              <div className="flex-1">
                <p className="font-medium text-foreground">PayPal</p>
                <p className="text-xs text-muted-foreground">john.doe@email.com</p>
              </div>
              <Badge className="bg-primary/20 text-primary">Default</Badge>
            </div>
            
            <div className="flex items-center gap-4 p-4 rounded-lg bg-muted/50 hover:border-primary/30 border border-transparent transition-colors cursor-pointer">
              <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
                <span className="text-purple-400 font-bold text-sm">UPI</span>
              </div>
              <div className="flex-1">
                <p className="font-medium text-foreground">UPI</p>
                <p className="text-xs text-muted-foreground">john@upi</p>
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
        
        <div className="space-y-3">
          {transactions.map((transaction, index) => (
            <motion.div
              key={transaction.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.05 }}
              className="flex items-center gap-4 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                transaction.type === "earning" ? "bg-primary/20" : "bg-destructive/20"
              }`}>
                {transaction.type === "earning" ? (
                  <ArrowDownRight className="w-5 h-5 text-primary" />
                ) : (
                  <ArrowUpRight className="w-5 h-5 text-destructive" />
                )}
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
              
              <p className={`text-lg font-display min-w-[80px] text-right ${
                transaction.amount > 0 ? "text-primary" : "text-destructive"
              }`}>
                {transaction.amount > 0 ? "+" : ""}${Math.abs(transaction.amount)}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Earnings;
