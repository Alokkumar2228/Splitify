import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Plus, Receipt, Wallet } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BalanceSummary } from '@/components/BalanceSummary';
import { GroupsList } from '@/components/GroupsList';
import { CreateGroupModal } from '@/components/CreateGroupModal';
import { useExpenseStore } from '@/store/expenseStore';

const Index = () => {
  const [showCreateGroup, setShowCreateGroup] = useState(false);
  const { currentUser, groups } = useExpenseStore();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="container py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-glow">
                <Wallet className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">SplitWise</h1>
                <p className="text-sm text-muted-foreground">Hi, {currentUser.name}</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container py-6 space-y-8">
        {/* Balance Summary */}
        <section>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-lg font-semibold mb-4"
          >
            Your Balance
          </motion.h2>
          <BalanceSummary />
        </section>

        {/* Quick Actions */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex gap-3">
            <Button
              onClick={() => setShowCreateGroup(true)}
              className="flex-1 h-12 gap-2"
            >
              <Plus className="h-5 w-5" />
              New Group
            </Button>
            {groups.length > 0 && (
              <Link to={`/group/${groups[0].id}`} className="flex-1">
                <Button variant="outline" className="w-full h-12 gap-2">
                  <Receipt className="h-5 w-5" />
                  Add Expense
                </Button>
              </Link>
            )}
          </div>
        </motion.section>

        {/* Groups List */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex items-center justify-between mb-4"
          >
            <h2 className="text-lg font-semibold">Your Groups</h2>
            <span className="text-sm text-muted-foreground">{groups.length} groups</span>
          </motion.div>
          <GroupsList />
        </section>
      </main>

      <CreateGroupModal
        isOpen={showCreateGroup}
        onClose={() => setShowCreateGroup(false)}
      />
    </div>
  );
};

export default Index;
