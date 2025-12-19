import { format } from 'date-fns';
import { motion } from 'framer-motion';
import { Trash2 } from 'lucide-react';
import { useExpenseStore } from '@/store/expenseStore';
import { Expense, Group } from '@/types/expense';
import { cn } from '@/lib/utils';

interface ExpenseItemProps {
  expense: Expense;
  group: Group;
  index: number;
}

const CATEGORY_EMOJIS: { [key: string]: string } = {
  food: '🍕',
  transport: '🚗',
  accommodation: '🏨',
  entertainment: '🎬',
  utilities: '💡',
  shopping: '🛍️',
  other: '📝',
};

export function ExpenseItem({ expense, group, index }: ExpenseItemProps) {
  const { currentUser, deleteExpense } = useExpenseStore();
  const paidByMember = group.members.find(m => m.id === expense.paidBy);
  const isPaidByCurrentUser = expense.paidBy === currentUser.id;
  
  const userSplit = expense.splits.find(s => s.userId === currentUser.id);
  const userOwes = userSplit && !isPaidByCurrentUser ? userSplit.amount : 0;
  const userIsOwed = isPaidByCurrentUser 
    ? expense.splits.filter(s => s.userId !== currentUser.id).reduce((sum, s) => sum + s.amount, 0)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.03 }}
      className="flex items-center gap-4 p-4 bg-card rounded-xl border border-border/50 shadow-card hover:shadow-card-hover transition-all group"
    >
      <div className="text-2xl w-12 h-12 rounded-xl bg-muted flex items-center justify-center">
        {CATEGORY_EMOJIS[expense.category || 'other']}
      </div>
      
      <div className="flex-1 min-w-0">
        <h4 className="font-medium truncate">{expense.description}</h4>
        <p className="text-sm text-muted-foreground">
          {paidByMember?.name} paid ${expense.amount.toFixed(2)}
          <span className="mx-1">•</span>
          {format(new Date(expense.createdAt), 'MMM d')}
        </p>
      </div>
      
      <div className="text-right">
        {userOwes > 0 && (
          <div>
            <p className="text-sm text-muted-foreground">you owe</p>
            <p className="font-semibold text-owing">${userOwes.toFixed(2)}</p>
          </div>
        )}
        {userIsOwed > 0 && (
          <div>
            <p className="text-sm text-muted-foreground">you lent</p>
            <p className="font-semibold text-owed">${userIsOwed.toFixed(2)}</p>
          </div>
        )}
        {userOwes === 0 && userIsOwed === 0 && (
          <p className="text-sm text-muted-foreground">not involved</p>
        )}
      </div>
      
      <button
        onClick={() => deleteExpense(expense.id)}
        className="opacity-0 group-hover:opacity-100 p-2 text-muted-foreground hover:text-destructive transition-all rounded-lg hover:bg-destructive/10"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </motion.div>
  );
}
