import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Users, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useExpenseStore } from '@/store/expenseStore';
import { User } from '@/types/expense';
import { v4 as uuidv4 } from 'uuid';

interface CreateGroupModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const EMOJIS = ['🏠', '✈️', '🍕', '🎉', '💼', '🎮', '🏖️', '🍿', '🚗', '💪'];

export function CreateGroupModal({ isOpen, onClose }: CreateGroupModalProps) {
  const { addGroup, currentUser, users } = useExpenseStore();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedEmoji, setSelectedEmoji] = useState('👥');
  const [members, setMembers] = useState<User[]>([currentUser]);
  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberEmail, setNewMemberEmail] = useState('');

  const handleAddMember = () => {
    if (newMemberName.trim()) {
      const existingUser = users.find(
        (u) => u.email.toLowerCase() === newMemberEmail.toLowerCase()
      );
      
      const newMember: User = existingUser || {
        id: uuidv4(),
        name: newMemberName.trim(),
        email: newMemberEmail.trim() || `${newMemberName.toLowerCase().replace(/\s/g, '')}@example.com`,
      };

      if (!members.find((m) => m.id === newMember.id)) {
        setMembers([...members, newMember]);
      }
      setNewMemberName('');
      setNewMemberEmail('');
    }
  };

  const handleRemoveMember = (userId: string) => {
    if (userId !== currentUser.id) {
      setMembers(members.filter((m) => m.id !== userId));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && members.length > 0) {
      addGroup({
        name: name.trim(),
        description: description.trim(),
        emoji: selectedEmoji,
        members,
      });
      onClose();
      resetForm();
    }
  };

  const resetForm = () => {
    setName('');
    setDescription('');
    setSelectedEmoji('👥');
    setMembers([currentUser]);
    setNewMemberName('');
    setNewMemberEmail('');
  };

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
              className="w-full max-w-md bg-card rounded-2xl shadow-xl max-h-[90vh] overflow-hidden"
            >
            <div className="p-6 border-b border-border">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">Create New Group</h2>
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
                <Label>Group Icon</Label>
                <div className="flex gap-2 flex-wrap">
                  {EMOJIS.map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => setSelectedEmoji(emoji)}
                      className={`w-10 h-10 text-xl rounded-lg transition-all ${
                        selectedEmoji === emoji
                          ? 'bg-primary/20 ring-2 ring-primary'
                          : 'bg-muted hover:bg-muted/80'
                      }`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="name">Group Name</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Weekend Trip"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description (optional)</Label>
                <Input
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="e.g., Shared expenses for our vacation"
                />
              </div>

              <div className="space-y-3">
                <Label className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  Members
                </Label>
                
                <div className="space-y-2">
                  {members.map((member) => (
                    <div
                      key={member.id}
                      className="flex items-center justify-between p-3 bg-muted rounded-lg"
                    >
                      <div>
                        <p className="font-medium text-sm">{member.name}</p>
                        <p className="text-xs text-muted-foreground">{member.email}</p>
                      </div>
                      {member.id !== currentUser.id && (
                        <button
                          type="button"
                          onClick={() => handleRemoveMember(member.id)}
                          className="p-1.5 text-muted-foreground hover:text-destructive transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                <div className="flex gap-2">
                  <div className="flex-1 space-y-2">
                    <Input
                      value={newMemberName}
                      onChange={(e) => setNewMemberName(e.target.value)}
                      placeholder="Name"
                      onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddMember())}
                    />
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={handleAddMember}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </form>

            <div className="p-6 border-t border-border bg-muted/30">
              <div className="flex gap-3">
                <Button variant="outline" onClick={onClose} className="flex-1">
                  Cancel
                </Button>
                <Button onClick={handleSubmit} className="flex-1">
                  Create Group
                </Button>
              </div>
            </div>
          </motion.div>          </div>        </>
      )}
    </AnimatePresence>
  );
}
