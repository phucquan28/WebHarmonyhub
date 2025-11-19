'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

type AppSettingsProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function AppSettings({ open, onOpenChange }: AppSettingsProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle>Cài đặt</DialogTitle>
          <DialogDescription>
            Tùy chỉnh trải nghiệm HarmonyHub của bạn.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-6 py-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="quality-streaming" className="flex flex-col gap-1">
              <span>Chất lượng phát trực tuyến</span>
              <span className="text-xs font-normal text-muted-foreground">
                Đặt chất lượng âm thanh mặc định.
              </span>
            </Label>
            <Select defaultValue="auto">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Chọn chất lượng" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="auto">Tự động</SelectItem>
                <SelectItem value="96">96 kbps</SelectItem>
                <SelectItem value="128">128 kbps</SelectItem>
                <SelectItem value="320">320 kbps (Cao nhất)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="autoplay" className="flex flex-col gap-1">
              <span>Tự động phát</span>
              <span className="text-xs font-normal text-muted-foreground">
                Tự động phát các bài hát tương tự khi nhạc của bạn kết thúc.
              </span>
            </Label>
            <Switch id="autoplay" defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="crossfade" className="flex flex-col gap-1">
              <span>Chuyển bài mượt mà</span>
              <span className="text-xs font-normal text-muted-foreground">
                Cho phép chuyển tiếp mượt mà giữa các bài hát.
              </span>
            </Label>
            <Switch id="crossfade" />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="notifications" className="flex flex-col gap-1">
              <span>Thông báo đẩy</span>
              <span className="text-xs font-normal text-muted-foreground">
                Nhận thông báo về các bản phát hành mới.
              </span>
            </Label>
            <Switch id="notifications" defaultChecked />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
