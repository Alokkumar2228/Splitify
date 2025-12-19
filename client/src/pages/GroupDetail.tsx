import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  Plus, 
  Users, 
  Receipt, 
  Wallet,
  Settings,
  UserPlus,
  Trash2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ExpenseItem } from '@/components/ExpenseItem';
import { SettlementCard } from '@/components/SettlementCard';
import { AddExpenseModal } from '@/components/AddExpenseModal';
import { useExpenseStore } from '@/store/expenseStore';
import { SimplifiedDebt } from '@/types/expense';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import NavBar from './LandingPage/components/NavBar';

export default function GroupDetail() {
  const { groupId } = useParams<{ groupId: string }>();
  const navigate = useNavigate();
  const { 
    groups, 
    expenses, 
    currentUser, 
    getGroupBalances, 
    getSimplifiedDebts,
    addSettlement,
    deleteGroup
  } = useExpenseStore();
  
  const [showAddExpense, setShowAddExpense] = useState(false);
  const [activeTab, setActiveTab] = useState('expenses');

  const group = groups.find(g => g.id === groupId);
  
  if (!group) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-2">Group not found</h2>
          <Button onClick={() => navigate('/')}>Go back home</Button>
        </div>
      </div>
    );
  }

  const groupExpenses = expenses
    .filter(e => e.groupId === groupId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  
  const balances = getGroupBalances(groupId);
  const simplifiedDebts = getSimplifiedDebts(groupId);
  
  const userBalance = balances.find(b => b.userId === currentUser.id);
  const userNetBalance = userBalance?.netBalance || 0;

  const handleSettle = (debt: SimplifiedDebt) => {
    addSettlement({
      groupId: group.id,
      fromUserId: debt.from,
      toUserId: debt.to,
      amount: debt.amount,
    });
    toast.success('Settlement recorded!', {
      description: `$${debt.amount.toFixed(2)} has been settled.`
    });
  };

  const handleDeleteGroup = () => {
    if (confirm('Are you sure you want to delete this group? This action cannot be undone.')) {
      deleteGroup(group.id);
      navigate('/');
      toast.success('Group deleted');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
        <NavBar />  
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="container py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/')}
              className="p-2 rounded-lg hover:bg-muted transition-colors"
            >
            </button>
            
            <div className="flex items-center gap-3 flex-1">
              <div className="text-3xl w-12 h-12 rounded-xl bg-muted flex items-center justify-center">
                {group.emoji || '👥'}
              </div>
              <div>
                <h1 className="text-xl font-bold">{group.name}</h1>
                <p className="text-sm text-muted-foreground">
                  {group.members.length} members
                </p>
              </div>
            </div>

            <button
              onClick={handleDeleteGroup}
              className="p-2 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
            >
              <Trash2 className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="container py-6 space-y-6">
        {/* Balance Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn(
            "p-5 rounded-2xl border shadow-card",
            userNetBalance > 0 
              ? 'bg-owed/5 border-owed/20' 
              : userNetBalance < 0 
                ? 'bg-owing/5 border-owing/20'
                : 'bg-card border-border/50'
          )}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Your balance in this group</p>
              <p className={cn(
                "text-3xl font-bold",
                userNetBalance > 0 ? 'text-owed' : userNetBalance < 0 ? 'text-owing' : 'text-foreground'
              )}>
                {userNetBalance >= 0 ? '+' : ''}${userNetBalance.toFixed(2)}
              </p>
            </div>
            <div className={cn(
              "p-3 rounded-xl",
              userNetBalance > 0 ? 'bg-owed/10' : userNetBalance < 0 ? 'bg-owing/10' : 'bg-muted'
            )}>
              <Wallet className={cn(
                "h-6 w-6",
                userNetBalance > 0 ? 'text-owed' : userNetBalance < 0 ? 'text-owing' : 'text-muted-foreground'
              )} />
            </div>
          </div>
          
          {userNetBalance !== 0 && (
            <p className="text-sm mt-3 text-muted-foreground">
              {userNetBalance > 0 
                ? 'You are owed money in this group' 
                : 'You owe money in this group'}
            </p>
          )}
        </motion.div>

        {/* Add Expense Button */}
        <Button
          onClick={() => setShowAddExpense(true)}
          className="w-full h-12 gap-2"
        >
          <Plus className="h-5 w-5" />
          Add Expense
        </Button>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList className="w-full grid grid-cols-3 h-12">
            <TabsTrigger value="expenses" className="gap-2 data-[state=active]:shadow-sm">
              <Receipt className="h-4 w-4" />
              <span className="hidden sm:inline">Expenses</span>
            </TabsTrigger>
            <TabsTrigger value="balances" className="gap-2 data-[state=active]:shadow-sm">
              <Wallet className="h-4 w-4" />
              <span className="hidden sm:inline">Balances</span>
            </TabsTrigger>
            <TabsTrigger value="members" className="gap-2 data-[state=active]:shadow-sm">
              <Users className="h-4 w-4" />
              <span className="hidden sm:inline">Members</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="expenses" className="space-y-3 mt-4">
            {groupExpenses.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <Receipt className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>No expenses yet</p>
                <p className="text-sm">Add your first expense to get started</p>
              </div>
            ) : (
              groupExpenses.map((expense, index) => (
                <ExpenseItem
                  key={expense.id}
                  expense={expense}
                  group={group}
                  index={index}
                />
              ))
            )}
          </TabsContent>

          <TabsContent value="balances" className="space-y-4 mt-4">
            <div>
              <h3 className="font-semibold mb-3">Simplified Settlements</h3>
              {simplifiedDebts.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground bg-muted/30 rounded-xl">
                  <p>🎉 All settled up!</p>
                  <p className="text-sm">No pending settlements</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {simplifiedDebts.map((debt, index) => (
                    <SettlementCard
                      key={`${debt.from}-${debt.to}-${index}`}
                      debt={debt}
                      group={group}
                      onSettle={handleSettle}
                    />
                  ))}
                </div>
              )}
            </div>

            <div>
              <h3 className="font-semibold mb-3">Individual Balances</h3>
              <div className="space-y-2">
                {balances.map((balance) => {
                  const member = group.members.find(m => m.id === balance.userId);
                  const isCurrentUser = balance.userId === currentUser.id;
                  
                  return (
                    <motion.div
                      key={balance.userId}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={cn(
                        "flex items-center justify-between p-4 rounded-xl border",
                        isCurrentUser
                          ? 'bg-card border-primary/20 shadow-card'
                          : 'bg-muted/30 border-border/50'
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          "w-10 h-10 rounded-full flex items-center justify-center font-semibold",
                          isCurrentUser ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'
                        )}>
                          {member?.name.charAt(0).toUpperCase()}
                        </div>
                        <span className={cn("font-medium", isCurrentUser && 'text-primary')}>
                          {isCurrentUser ? 'You' : member?.name}
                        </span>
                      </div>
                      <span className={cn(
                        "font-semibold",
                        balance.netBalance > 0 ? 'text-owed' : balance.netBalance < 0 ? 'text-owing' : 'text-muted-foreground'
                      )}>
                        {balance.netBalance >= 0 ? '+' : ''}${balance.netBalance.toFixed(2)}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="members" className="space-y-3 mt-4">
            {group.members.map((member, index) => {
              const isCurrentUser = member.id === currentUser.id;
              
              return (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={cn(
                    "flex items-center gap-4 p-4 rounded-xl border",
                    isCurrentUser
                      ? 'bg-card border-primary/20 shadow-card'
                      : 'bg-muted/30 border-border/50'
                  )}
                >
                  <div className={cn(
                    "w-12 h-12 rounded-full flex items-center justify-center text-lg font-semibold",
                    isCurrentUser ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                  )}>
                    {member.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">
                      {member.name}
                      {isCurrentUser && <span className="text-primary ml-2">(You)</span>}
                    </p>
                    <p className="text-sm text-muted-foreground">{member.email}</p>
                  </div>
                </motion.div>
              );
            })}
          </TabsContent>
        </Tabs>
      </main>

      <AddExpenseModal
        isOpen={showAddExpense}
        onClose={() => setShowAddExpense(false)}
        group={group}
      />
    </div>
  );
}
