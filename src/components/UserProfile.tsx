'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useToast } from '@/hooks/use-toast';
import { useUser, useAuth } from '@/firebase';
import { updateProfile } from 'firebase/auth';

type UserProfileProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function UserProfile({ open, onOpenChange }: UserProfileProps) {
  const { user } = useUser();
  const auth = useAuth();
  const { toast } = useToast();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!auth.currentUser) return;

    const formData = new FormData(event.currentTarget);
    const displayName = formData.get('displayName') as string;

    try {
      await updateProfile(auth.currentUser, { displayName });
      toast({
        title: 'Hồ sơ đã được cập nhật',
        description: `Tên hiển thị của bạn đã được đổi thành "${displayName}".`,
      });
      onOpenChange(false);
    } catch (error) {
      console.error("Profile update failed:", error);
      toast({
        variant: 'destructive',
        title: 'Cập nhật hồ sơ thất bại',
        description: 'Đã có lỗi xảy ra, vui lòng thử lại.',
      });
    }
  };

  if (!user) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Hồ sơ</DialogTitle>
          <DialogDescription>
            Xem và chỉnh sửa thông tin cá nhân của bạn tại đây.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="flex flex-col items-center gap-4">
              <Avatar className="h-24 w-24">
                <AvatarImage src={user.photoURL || undefined} alt={user.displayName || 'User'} data-ai-hint="person portrait" />
                <AvatarFallback>{user.displayName?.charAt(0).toUpperCase() || user.email?.charAt(0).toUpperCase()}</AvatarFallback>
              </Avatar>
              <Button variant="outline" size="sm" type="button">
                Thay đổi ảnh
              </Button>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="displayName" className="text-right">
                Tên
              </Label>
              <Input
                id="displayName"
                name="displayName"
                defaultValue={user.displayName || ''}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="email" className="text-right">
                Email
              </Label>
              <Input id="email" defaultValue={user.email || ''} className="col-span-3" disabled />
            </div>
          </div>
          <DialogFooter>
            <Button type="submit">Lưu thay đổi</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
