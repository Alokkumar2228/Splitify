import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useExpenseStore } from '@/store/expenseStore';
import { SimplifiedDebt, Group } from '@/types/expense';
import { cn } from '@/lib/utils';

interface SettlementCardProps {
  debt: SimplifiedDebt;
  group: Group;
  onSettle: (debt: SimplifiedDebt) => void;
}

export function SettlementCard({ debt, group, onSettle }: SettlementCardProps) {
  const { currentUser } = useExpenseStore();
  const fromMember = group.members.find(m => m.id === debt.from);
  const toMember = group.members.find(m => m.id === debt.to);
  
  const isCurrentUserFrom = debt.from === currentUser.id;
  const isCurrentUserTo = debt.to === currentUser.id;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "p-4 rounded-xl border transition-all",
        isCurrentUserFrom || isCurrentUserTo
          ? 'bg-card border-primary/20 shadow-card'
          : 'bg-muted/30 border-border/50'
      )}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className={cn(
            "w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold",
            isCurrentUserFrom ? 'bg-owing/10 text-owing' : 'bg-muted text-muted-foreground'
          )}>
            {fromMember?.name.charAt(0).toUpperCase()}
          </div>
          
          <div className="flex items-center gap-2 text-muted-foreground">
            <ArrowRight className="h-4 w-4" />
          </div>
          
          <div className={cn(
            "w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold",
            isCurrentUserTo ? 'bg-owed/10 text-owed' : 'bg-muted text-muted-foreground'
          )}>
            {toMember?.name.charAt(0).toUpperCase()}
          </div>
          
          <div className="flex-1 min-w-0">
            <p className="text-sm truncate">
              <span className={cn("font-medium", isCurrentUserFrom && 'text-owing')}>
                {isCurrentUserFrom ? 'You' : fromMember?.name}
              </span>
              <span className="text-muted-foreground"> pays </span>
              <span className={cn("font-medium", isCurrentUserTo && 'text-owed')}>
                {isCurrentUserTo ? 'you' : toMember?.name}
              </span>
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <span className={cn(
            "font-semibold text-lg",
            isCurrentUserFrom ? 'text-owing' : isCurrentUserTo ? 'text-owed' : 'text-foreground'
          )}>
            ${debt.amount.toFixed(2)}
          </span>
          
          {(isCurrentUserFrom || isCurrentUserTo) && (
            <Button
              size="sm"
              variant={isCurrentUserFrom ? "default" : "outline"}
              onClick={() => onSettle(debt)}
              className="h-8"
            >
              <Check className="h-4 w-4 mr-1" />
              Settle
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
