import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Users, ChevronRight } from 'lucide-react';
import { useExpenseStore } from '@/store/expenseStore';
import { cn } from '@/lib/utils';

export function GroupsList() {
  const navigate = useNavigate();
  const { groups, getGroupBalances, currentUser, expenses } = useExpenseStore();

  const getGroupUserBalance = (groupId: string) => {
    const balances = getGroupBalances(groupId);
    const userBalance = balances.find((b) => b.userId === currentUser.id);
    return userBalance?.netBalance || 0;
  };

  const getGroupExpenseCount = (groupId: string) => {
    return expenses.filter((e) => e.groupId === groupId).length;
  };

  return (
    <div className="space-y-3">
      {groups.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          <Users className="h-12 w-12 mx-auto mb-3 opacity-50" />
          <p>No groups yet. Create your first group!</p>
        </div>
      ) : (
        groups.map((group, index) => {
          const balance = getGroupUserBalance(group.id);
          const expenseCount = getGroupExpenseCount(group.id);

          return (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => navigate(`/group/${group.id}`)}
              className="bg-card rounded-xl p-4 shadow-card border border-border/50 cursor-pointer hover:shadow-card-hover hover:border-primary/20 transition-all duration-200 group"
            >
              <div className="flex items-center gap-4">
                <div className="text-3xl w-12 h-12 rounded-xl bg-muted flex items-center justify-center">
                  {group.emoji || '👥'}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground truncate group-hover:text-primary transition-colors">
                    {group.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {group.members.length} members • {expenseCount} expenses
                  </p>
                </div>
                <div className="text-right flex items-center gap-2">
                  <div>
                    {balance !== 0 && (
                      <p className={cn(
                        "font-semibold",
                        balance > 0 ? "text-owed" : "text-owing"
                      )}>
                        {balance > 0 ? '+' : ''}${balance.toFixed(2)}
                      </p>
                    )}
                    {balance === 0 && (
                      <p className="text-muted-foreground text-sm">settled up</p>
                    )}
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
              </div>
            </motion.div>
          );
        })
      )}
    </div>
  );
}
