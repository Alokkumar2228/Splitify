import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Receipt, DollarSign, Users, Percent, Hash, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useExpenseStore } from '@/store/expenseStore';
import { SplitType, ExpenseSplit, Group } from '@/types/expense';
import { cn } from '@/lib/utils';

interface AddExpenseModalProps {
  isOpen: boolean;
  onClose: () => void;
  group: Group;
}

const SPLIT_TYPES: { type: SplitType; label: string; icon: React.ReactNode; description: string }[] = [
  { type: 'equal', label: 'Equal', icon: <Users className="h-4 w-4" />, description: 'Split equally among all' },
  { type: 'exact', label: 'Exact', icon: <Hash className="h-4 w-4" />, description: 'Enter exact amounts' },
  { type: 'percentage', label: 'Percentage', icon: <Percent className="h-4 w-4" />, description: 'Split by percentages' },
];

const CATEGORIES = [
  { id: 'food', emoji: '🍕', label: 'Food' },
  { id: 'transport', emoji: '🚗', label: 'Transport' },
  { id: 'accommodation', emoji: '🏨', label: 'Stay' },
  { id: 'entertainment', emoji: '🎬', label: 'Fun' },
  { id: 'utilities', emoji: '💡', label: 'Bills' },
  { id: 'shopping', emoji: '🛍️', label: 'Shop' },
  { id: 'other', emoji: '📝', label: 'Other' },
];

export function AddExpenseModal({ isOpen, onClose, group }: AddExpenseModalProps) {
  const { addExpense, currentUser } = useExpenseStore();
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [paidBy, setPaidBy] = useState(currentUser.id);
  const [splitType, setSplitType] = useState<SplitType>('equal');
  const [category, setCategory] = useState('other');
  const [selectedMembers, setSelectedMembers] = useState<string[]>(group.members.map(m => m.id));
  const [customSplits, setCustomSplits] = useState<{ [userId: string]: string }>({});

  useEffect(() => {
    if (isOpen) {
      setSelectedMembers(group.members.map(m => m.id));
      const initialSplits: { [userId: string]: string } = {};
      group.members.forEach(m => {
        initialSplits[m.id] = '';
      });
      setCustomSplits(initialSplits);
    }
  }, [isOpen, group.members]);

  const toggleMember = (memberId: string) => {
    setSelectedMembers(prev => 
      prev.includes(memberId)
        ? prev.filter(id => id !== memberId)
        : [...prev, memberId]
    );
  };

  const calculateSplits = (): ExpenseSplit[] => {
    const totalAmount = parseFloat(amount) || 0;
    const activeMembers = group.members.filter(m => selectedMembers.includes(m.id));

    if (splitType === 'equal') {
      const splitAmount = totalAmount / activeMembers.length;
      return activeMembers.map(member => ({
        userId: member.id,
        amount: Math.round(splitAmount * 100) / 100,
      }));
    }

    if (splitType === 'exact') {
      return activeMembers.map(member => ({
        userId: member.id,
        amount: parseFloat(customSplits[member.id]) || 0,
      }));
    }

    if (splitType === 'percentage') {
      return activeMembers.map(member => {
        const percentage = parseFloat(customSplits[member.id]) || 0;
        return {
          userId: member.id,
          amount: Math.round((totalAmount * percentage / 100) * 100) / 100,
          percentage,
        };
      });
    }

    return [];
  };

  const getTotalCustom = () => {
    if (splitType === 'exact') {
      return Object.values(customSplits).reduce((sum, val) => sum + (parseFloat(val) || 0), 0);
    }
    if (splitType === 'percentage') {
      return Object.values(customSplits).reduce((sum, val) => sum + (parseFloat(val) || 0), 0);
    }
    return 0;
  };

  const isValidSplit = () => {
    const totalAmount = parseFloat(amount) || 0;
    if (splitType === 'equal') return selectedMembers.length > 0;
    if (splitType === 'exact') {
      const total = getTotalCustom();
      return Math.abs(total - totalAmount) < 0.01;
    }
    if (splitType === 'percentage') {
      const total = getTotalCustom();
      return Math.abs(total - 100) < 0.01;
    }
    return false;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (description.trim() && parseFloat(amount) > 0 && isValidSplit()) {
      addExpense({
        groupId: group.id,
        description: description.trim(),
        amount: parseFloat(amount),
        paidBy,
        splitType,
        splits: calculateSplits(),
        category,
      });
      onClose();
      resetForm();
    }
  };

  const resetForm = () => {
    setDescription('');
    setAmount('');
    setPaidBy(currentUser.id);
    setSplitType('equal');
    setCategory('other');
    setSelectedMembers(group.members.map(m => m.id));
    setCustomSplits({});
  };

  const totalAmount = parseFloat(amount) || 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-lg bg-card rounded-2xl shadow-xl max-h-[90vh] overflow-hidden"
            >
            <div className="p-6 border-b border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Receipt className="h-5 w-5 text-primary" />
                  </div>
                  <h2 className="text-xl font-semibold">Add Expense</h2>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg hover:bg-muted transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5 overflow-y-auto max-h-[calc(90vh-180px)]">
              <div className="space-y-2">
                <Label>Category</Label>
                <div className="flex gap-2 flex-wrap">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCategory(cat.id)}
                      className={cn(
                        "px-3 py-2 rounded-lg text-sm flex items-center gap-2 transition-all",
                        category === cat.id
                          ? 'bg-primary/20 ring-2 ring-primary text-primary'
                          : 'bg-muted hover:bg-muted/80 text-muted-foreground'
                      )}
                    >
                      <span>{cat.emoji}</span>
                      <span>{cat.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Input
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="e.g., Dinner at restaurant"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="amount">Amount</Label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="amount"
                    type="number"
                    step="0.01"
                    min="0"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    className="pl-9"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Paid by</Label>
                <div className="flex gap-2 flex-wrap">
                  {group.members.map((member) => (
                    <button
                      key={member.id}
                      type="button"
                      onClick={() => setPaidBy(member.id)}
                      className={cn(
                        "px-3 py-2 rounded-lg text-sm transition-all",
                        paidBy === member.id
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted hover:bg-muted/80 text-foreground'
                      )}
                    >
                      {member.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <Label>Split type</Label>
                <div className="grid grid-cols-3 gap-2">
                  {SPLIT_TYPES.map((st) => (
                    <button
                      key={st.type}
                      type="button"
                      onClick={() => setSplitType(st.type)}
                      className={cn(
                        "p-3 rounded-xl text-center transition-all border-2",
                        splitType === st.type
                          ? 'border-primary bg-primary/5'
                          : 'border-transparent bg-muted hover:bg-muted/80'
                      )}
                    >
                      <div className={cn(
                        "mx-auto mb-2 w-8 h-8 rounded-lg flex items-center justify-center",
                        splitType === st.type ? 'bg-primary text-primary-foreground' : 'bg-background'
                      )}>
                        {st.icon}
                      </div>
                      <p className="font-medium text-sm">{st.label}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <Label className="flex items-center justify-between">
                  <span>Split between</span>
                  {splitType === 'equal' && totalAmount > 0 && selectedMembers.length > 0 && (
                    <span className="text-sm text-muted-foreground">
                      ${(totalAmount / selectedMembers.length).toFixed(2)} each
                    </span>
                  )}
                  {splitType === 'exact' && (
                    <span className={cn(
                      "text-sm",
                      Math.abs(getTotalCustom() - totalAmount) < 0.01 ? 'text-owed' : 'text-owing'
                    )}>
                      ${getTotalCustom().toFixed(2)} / ${totalAmount.toFixed(2)}
                    </span>
                  )}
                  {splitType === 'percentage' && (
                    <span className={cn(
                      "text-sm",
                      Math.abs(getTotalCustom() - 100) < 0.01 ? 'text-owed' : 'text-owing'
                    )}>
                      {getTotalCustom().toFixed(0)}% / 100%
                    </span>
                  )}
                </Label>
                
                <div className="space-y-2">
                  {group.members.map((member) => (
                    <div
                      key={member.id}
                      className={cn(
                        "flex items-center gap-3 p-3 rounded-lg transition-all",
                        selectedMembers.includes(member.id)
                          ? 'bg-muted'
                          : 'bg-muted/30 opacity-60'
                      )}
                    >
                      <button
                        type="button"
                        onClick={() => toggleMember(member.id)}
                        className={cn(
                          "w-5 h-5 rounded border-2 flex items-center justify-center transition-all",
                          selectedMembers.includes(member.id)
                            ? 'bg-primary border-primary text-primary-foreground'
                            : 'border-muted-foreground'
                        )}
                      >
                        {selectedMembers.includes(member.id) && <Check className="h-3 w-3" />}
                      </button>
                      <span className="flex-1 font-medium text-sm">{member.name}</span>
                      
                      {splitType !== 'equal' && selectedMembers.includes(member.id) && (
                        <div className="flex items-center gap-1">
                          {splitType === 'exact' && <DollarSign className="h-3 w-3 text-muted-foreground" />}
                          <Input
                            type="number"
                            step={splitType === 'percentage' ? '1' : '0.01'}
                            min="0"
                            value={customSplits[member.id] || ''}
                            onChange={(e) => setCustomSplits(prev => ({
                              ...prev,
                              [member.id]: e.target.value
                            }))}
                            className="w-20 h-8 text-sm text-right"
                            placeholder="0"
                          />
                          {splitType === 'percentage' && <Percent className="h-3 w-3 text-muted-foreground" />}
                        </div>
                      )}
                      
                      {splitType === 'equal' && selectedMembers.includes(member.id) && totalAmount > 0 && (
                        <span className="text-sm text-muted-foreground">
                          ${(totalAmount / selectedMembers.length).toFixed(2)}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </form>

            <div className="p-6 border-t border-border bg-muted/30">
              <div className="flex gap-3">
                <Button variant="outline" onClick={onClose} className="flex-1">
                  Cancel
                </Button>
                <Button 
                  onClick={handleSubmit} 
                  className="flex-1"
                  disabled={!description.trim() || !parseFloat(amount) || !isValidSplit()}
                >
                  Add Expense
                </Button>
              </div>
            </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
