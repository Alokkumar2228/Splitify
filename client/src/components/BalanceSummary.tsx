import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { useExpenseStore } from '@/store/expenseStore';
import { cn } from '@/lib/utils';

export function BalanceSummary() {
  const { getUserTotalBalance } = useExpenseStore();
  const { totalOwed, totalOwing, netBalance } = getUserTotalBalance();

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-card rounded-xl p-5 shadow-card border border-border/50"
      >
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-lg bg-owed/10">
            <TrendingUp className="h-5 w-5 text-owed" />
          </div>
          <span className="text-sm font-medium text-muted-foreground">You are owed</span>
        </div>
        <p className="text-2xl font-semibold text-owed">
          ${totalOwed.toFixed(2)}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-card rounded-xl p-5 shadow-card border border-border/50"
      >
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-lg bg-owing/10">
            <TrendingDown className="h-5 w-5 text-owing" />
          </div>
          <span className="text-sm font-medium text-muted-foreground">You owe</span>
        </div>
        <p className="text-2xl font-semibold text-owing">
          ${totalOwing.toFixed(2)}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-card rounded-xl p-5 shadow-card border border-border/50"
      >
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <Wallet className="h-5 w-5 text-primary" />
          </div>
          <span className="text-sm font-medium text-muted-foreground">Net balance</span>
        </div>
        <p className={cn(
          "text-2xl font-semibold",
          netBalance >= 0 ? "text-owed" : "text-owing"
        )}>
          {netBalance >= 0 ? '+' : ''}${netBalance.toFixed(2)}
        </p>
      </motion.div>
    </div>
  );
}
