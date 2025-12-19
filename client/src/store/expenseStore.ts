import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';
import { User, Group, Expense, Settlement, Balance, SimplifiedDebt, SplitType, ExpenseSplit } from '@/types/expense';

interface ExpenseStore {
  currentUser: User;
  users: User[];
  groups: Group[];
  expenses: Expense[];
  settlements: Settlement[];
  
  // User actions
  setCurrentUser: (user: User) => void;
  addUser: (user: Omit<User, 'id'>) => User;
  
  // Group actions
  addGroup: (group: Omit<Group, 'id' | 'createdAt'>) => Group;
  updateGroup: (groupId: string, updates: Partial<Group>) => void;
  deleteGroup: (groupId: string) => void;
  addMemberToGroup: (groupId: string, user: User) => void;
  removeMemberFromGroup: (groupId: string, userId: string) => void;
  
  // Expense actions
  addExpense: (expense: Omit<Expense, 'id' | 'createdAt'>) => Expense;
  updateExpense: (expenseId: string, updates: Partial<Expense>) => void;
  deleteExpense: (expenseId: string) => void;
  
  // Settlement actions
  addSettlement: (settlement: Omit<Settlement, 'id' | 'createdAt'>) => Settlement;
  
  // Balance calculations
  getGroupBalances: (groupId: string) => Balance[];
  getSimplifiedDebts: (groupId: string) => SimplifiedDebt[];
  getUserTotalBalance: () => { totalOwed: number; totalOwing: number; netBalance: number };
}

const defaultUser: User = {
  id: 'user-1',
  name: 'You',
  email: 'you@example.com',
};

export const useExpenseStore = create<ExpenseStore>()(
  persist(
    (set, get) => ({
      currentUser: defaultUser,
      users: [
        defaultUser,
        { id: 'user-2', name: 'Alice', email: 'alice@example.com' },
        { id: 'user-3', name: 'Bob', email: 'bob@example.com' },
        { id: 'user-4', name: 'Charlie', email: 'charlie@example.com' },
      ],
      groups: [
        {
          id: 'group-1',
          name: 'Weekend Trip',
          description: 'Beach vacation expenses',
          emoji: '🏖️',
          members: [
            defaultUser,
            { id: 'user-2', name: 'Alice', email: 'alice@example.com' },
            { id: 'user-3', name: 'Bob', email: 'bob@example.com' },
          ],
          createdAt: new Date('2024-01-15'),
        },
        {
          id: 'group-2',
          name: 'Apartment',
          description: 'Shared living expenses',
          emoji: '🏠',
          members: [
            defaultUser,
            { id: 'user-4', name: 'Charlie', email: 'charlie@example.com' },
          ],
          createdAt: new Date('2024-02-01'),
        },
      ],
      expenses: [
        {
          id: 'expense-1',
          groupId: 'group-1',
          description: 'Hotel booking',
          amount: 450,
          paidBy: 'user-1',
          splitType: 'equal',
          splits: [
            { userId: 'user-1', amount: 150 },
            { userId: 'user-2', amount: 150 },
            { userId: 'user-3', amount: 150 },
          ],
          createdAt: new Date('2024-01-16'),
          category: 'accommodation',
        },
        {
          id: 'expense-2',
          groupId: 'group-1',
          description: 'Dinner',
          amount: 120,
          paidBy: 'user-2',
          splitType: 'equal',
          splits: [
            { userId: 'user-1', amount: 40 },
            { userId: 'user-2', amount: 40 },
            { userId: 'user-3', amount: 40 },
          ],
          createdAt: new Date('2024-01-17'),
          category: 'food',
        },
        {
          id: 'expense-3',
          groupId: 'group-2',
          description: 'Electricity bill',
          amount: 80,
          paidBy: 'user-4',
          splitType: 'equal',
          splits: [
            { userId: 'user-1', amount: 40 },
            { userId: 'user-4', amount: 40 },
          ],
          createdAt: new Date('2024-02-05'),
          category: 'utilities',
        },
      ],
      settlements: [],

      setCurrentUser: (user) => set({ currentUser: user }),
      
      addUser: (userData) => {
        const user: User = { ...userData, id: uuidv4() };
        set((state) => ({ users: [...state.users, user] }));
        return user;
      },

      addGroup: (groupData) => {
        const group: Group = {
          ...groupData,
          id: uuidv4(),
          createdAt: new Date(),
        };
        set((state) => ({ groups: [...state.groups, group] }));
        return group;
      },

      updateGroup: (groupId, updates) => {
        set((state) => ({
          groups: state.groups.map((g) =>
            g.id === groupId ? { ...g, ...updates } : g
          ),
        }));
      },

      deleteGroup: (groupId) => {
        set((state) => ({
          groups: state.groups.filter((g) => g.id !== groupId),
          expenses: state.expenses.filter((e) => e.groupId !== groupId),
          settlements: state.settlements.filter((s) => s.groupId !== groupId),
        }));
      },

      addMemberToGroup: (groupId, user) => {
        set((state) => ({
          groups: state.groups.map((g) =>
            g.id === groupId
              ? { ...g, members: [...g.members, user] }
              : g
          ),
        }));
      },

      removeMemberFromGroup: (groupId, userId) => {
        set((state) => ({
          groups: state.groups.map((g) =>
            g.id === groupId
              ? { ...g, members: g.members.filter((m) => m.id !== userId) }
              : g
          ),
        }));
      },

      addExpense: (expenseData) => {
        const expense: Expense = {
          ...expenseData,
          id: uuidv4(),
          createdAt: new Date(),
        };
        set((state) => ({ expenses: [...state.expenses, expense] }));
        return expense;
      },

      updateExpense: (expenseId, updates) => {
        set((state) => ({
          expenses: state.expenses.map((e) =>
            e.id === expenseId ? { ...e, ...updates } : e
          ),
        }));
      },

      deleteExpense: (expenseId) => {
        set((state) => ({
          expenses: state.expenses.filter((e) => e.id !== expenseId),
        }));
      },

      addSettlement: (settlementData) => {
        const settlement: Settlement = {
          ...settlementData,
          id: uuidv4(),
          createdAt: new Date(),
        };
        set((state) => ({ settlements: [...state.settlements, settlement] }));
        return settlement;
      },

      getGroupBalances: (groupId) => {
        const { expenses, settlements } = get();
        const group = get().groups.find((g) => g.id === groupId);
        if (!group) return [];

        const balances: Map<string, Balance> = new Map();
        
        // Initialize balances for all members
        group.members.forEach((member) => {
          balances.set(member.id, {
            userId: member.id,
            owes: {},
            isOwed: {},
            netBalance: 0,
          });
        });

        // Calculate from expenses
        const groupExpenses = expenses.filter((e) => e.groupId === groupId);
        groupExpenses.forEach((expense) => {
          expense.splits.forEach((split) => {
            if (split.userId !== expense.paidBy) {
              const payerBalance = balances.get(expense.paidBy);
              const debtorBalance = balances.get(split.userId);
              
              if (payerBalance && debtorBalance) {
                // Payer is owed by debtor
                payerBalance.isOwed[split.userId] = 
                  (payerBalance.isOwed[split.userId] || 0) + split.amount;
                payerBalance.netBalance += split.amount;
                
                // Debtor owes payer
                debtorBalance.owes[expense.paidBy] = 
                  (debtorBalance.owes[expense.paidBy] || 0) + split.amount;
                debtorBalance.netBalance -= split.amount;
              }
            }
          });
        });

        // Subtract settlements
        const groupSettlements = settlements.filter((s) => s.groupId === groupId);
        groupSettlements.forEach((settlement) => {
          const fromBalance = balances.get(settlement.fromUserId);
          const toBalance = balances.get(settlement.toUserId);
          
          if (fromBalance && toBalance) {
            fromBalance.owes[settlement.toUserId] = 
              Math.max(0, (fromBalance.owes[settlement.toUserId] || 0) - settlement.amount);
            fromBalance.netBalance += settlement.amount;
            
            toBalance.isOwed[settlement.fromUserId] = 
              Math.max(0, (toBalance.isOwed[settlement.fromUserId] || 0) - settlement.amount);
            toBalance.netBalance -= settlement.amount;
          }
        });

        return Array.from(balances.values());
      },

      getSimplifiedDebts: (groupId) => {
        const balances = get().getGroupBalances(groupId);
        const group = get().groups.find((g) => g.id === groupId);
        if (!group) return [];

        // Create net balance map
        const netBalances: { userId: string; balance: number }[] = balances.map((b) => ({
          userId: b.userId,
          balance: b.netBalance,
        }));

        // Separate into creditors and debtors
        const creditors = netBalances
          .filter((b) => b.balance > 0.01)
          .sort((a, b) => b.balance - a.balance);
        const debtors = netBalances
          .filter((b) => b.balance < -0.01)
          .sort((a, b) => a.balance - b.balance);

        const simplifiedDebts: SimplifiedDebt[] = [];

        let i = 0;
        let j = 0;

        while (i < debtors.length && j < creditors.length) {
          const debtor = debtors[i];
          const creditor = creditors[j];
          const amount = Math.min(Math.abs(debtor.balance), creditor.balance);

          if (amount > 0.01) {
            simplifiedDebts.push({
              from: debtor.userId,
              to: creditor.userId,
              amount: Math.round(amount * 100) / 100,
            });
          }

          debtor.balance += amount;
          creditor.balance -= amount;

          if (Math.abs(debtor.balance) < 0.01) i++;
          if (creditor.balance < 0.01) j++;
        }

        return simplifiedDebts;
      },

      getUserTotalBalance: () => {
        const { groups, currentUser } = get();
        let totalOwed = 0;
        let totalOwing = 0;

        groups.forEach((group) => {
          const balances = get().getGroupBalances(group.id);
          const userBalance = balances.find((b) => b.userId === currentUser.id);
          
          if (userBalance) {
            Object.values(userBalance.isOwed).forEach((amount: number) => {
              totalOwed += amount;
            });
            Object.values(userBalance.owes).forEach((amount: number) => {
              totalOwing += amount;
            });
          }
        });

        return {
          totalOwed: Math.round(totalOwed * 100) / 100,
          totalOwing: Math.round(totalOwing * 100) / 100,
          netBalance: Math.round((totalOwed - totalOwing) * 100) / 100,
        };
      },
    }),
    {
      name: 'expense-store',
      partialize: (state) => ({
        currentUser: state.currentUser,
        users: state.users,
        groups: state.groups,
        expenses: state.expenses,
        settlements: state.settlements,
      }),
    }
  )
);
