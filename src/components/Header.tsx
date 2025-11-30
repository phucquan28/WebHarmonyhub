
'use client';

import { useState, useEffect } from 'react';
import {
  Bell,
  User as UserIcon,
  LogOut,
  Settings,
  Crown,
  Menu,
  Search,
  CreditCard,
  Sun,
  Moon,
} from 'lucide-react';
import { useTheme } from 'next-themes';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuGroup,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuPortal,
  DropdownMenuSubContent,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { useRouter } from 'next/navigation';
import { useSidebar } from './ui/sidebar';
import { UserProfile } from './UserProfile';
import { AppSettings } from './AppSettings';
import { Input } from './ui/input';
import { SearchDialog } from './SearchDialog';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { cn } from '@/lib/utils';
import { Label } from './ui/label';
import { useAuth, useUser } from '@/firebase';
import { signOut } from 'firebase/auth';
import { AuthDialog } from './AuthDialog';
import { Skeleton } from './ui/skeleton';

type Notification = {
  title: string;
  description: string;
};

export function Header() {
  const { toggleSidebar } = useSidebar();
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const [isProfileOpen, setProfileOpen] = useState(false);
  const [isSettingsOpen, setSettingsOpen] = useState(false);
  const [isLogoutAlertOpen, setLogoutAlertOpen] = useState(false);
  const [isAllNotificationsOpen, setAllNotificationsOpen] = useState(false);
  const [isUpgradeProOpen, setUpgradeProOpen] = useState(false);
  const [isPaymentOpen, setPaymentOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('');
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [isAuthDialogOpen, setAuthDialogOpen] = useState(false);
  const { toast } = useToast();
  const { setTheme } = useTheme();
  const router = useRouter();

  const [placeholder, setPlaceholder] = useState('Bạn muốn nghe gì?');

  const [selectedNotification, setSelectedNotification] = useState<Notification | null>(null);

  const notifications: Notification[] = [
    {
      title: 'Playlist mới dành cho bạn',
      description: '"Indie Chill" đã được tạo dựa trên sở thích của bạn.',
    },
    {
      title: 'Phát hành mới từ Nova',
      description: 'Album "Điện Tử" hiện đã có mặt.',
    },
    {
        title: 'Chào mừng đến với HarmonyHub!',
        description: 'Khám phá các tính năng và bắt đầu nghe nhạc.',
    }
  ];

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    
    // Only run the effect if the user is loaded and exists
    if (user && !isUserLoading) {
      const greetings = [
        `Chào, ${user.displayName || 'bạn'}!`,
        'Bạn muốn nghe gì hôm nay?',
        'Tìm kiếm bài hát yêu thích...',
        'Khám phá playlist mới...',
      ];
      let currentIndex = 0;
      let currentGreetingIndex = 0;
      let isDeleting = false;
      
      const type = () => {
        const fullText = greetings[currentGreetingIndex];
        const currentText = isDeleting
          ? fullText.substring(0, currentIndex - 1)
          : fullText.substring(0, currentIndex + 1);

        setPlaceholder(currentText);

        if (!isDeleting && currentText === fullText) {
          isDeleting = true;
          timeoutId = setTimeout(type, 2000);
        } else if (isDeleting && currentText === '') {
          isDeleting = false;
          currentGreetingIndex = (currentGreetingIndex + 1) % greetings.length;
          timeoutId = setTimeout(type, 500);
        } else {
          currentIndex = isDeleting ? currentIndex - 1 : currentIndex + 1;
          const typingSpeed = isDeleting ? 75 : 150;
          timeoutId = setTimeout(type, typingSpeed);
        }
      };
      timeoutId = setTimeout(type, 1000);
    } else {
      setPlaceholder('Bạn muốn nghe gì?');
    }

    return () => clearTimeout(timeoutId);
  }, [user, isUserLoading]);
  
  const handleUpgradeClick = (planName: string) => {
    setSelectedPlan(planName);
    setUpgradeProOpen(false);
    setPaymentOpen(true);
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentOpen(false);
    toast({
      title: 'Giao dịch hoàn tất!',
      description: `Cảm ơn bạn đã nâng cấp lên gói ${selectedPlan}.`,
    });
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.refresh();
      toast({ title: 'Đã đăng xuất thành công.' });
    } catch (error) {
      console.error("Logout failed:", error);
      toast({
        variant: 'destructive',
        title: 'Đã xảy ra lỗi khi đăng xuất.',
        description: 'Vui lòng thử lại.'
      });
    }
  };
  
  const onAuthSuccess = () => {
    setAuthDialogOpen(false);
    toast({ title: 'Đăng nhập thành công!' });
    router.refresh();
  };

  const renderUserMenu = () => {
    if (isUserLoading) {
      return (
        <Skeleton className="h-8 w-8 rounded-full" />
      );
    }

    if (!user || user.isAnonymous) {
      return (
        <Button onClick={() => setAuthDialogOpen(true)}>Đăng nhập</Button>
      );
    }
    
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="relative h-8 w-8 rounded-full">
            <Avatar className="h-8 w-8">
              <AvatarImage src={user.photoURL || undefined} alt={user.displayName || 'User'} data-ai-hint="person portrait" />
              <AvatarFallback>{user.displayName?.charAt(0).toUpperCase() || user.email?.charAt(0).toUpperCase()}</AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="end" forceMount>
          <DropdownMenuLabel className="font-normal">
            <div className="flex flex-col space-y-1">
              <p className="text-sm font-medium leading-none">{user.displayName}</p>
              <p className="text-xs leading-none text-muted-foreground">
                {user.email}
              </p>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem onSelect={() => setProfileOpen(true)}>
              <UserIcon className="mr-2 h-4 w-4" />
              <span>Hồ sơ</span>
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => setUpgradeProOpen(true)}>
              <Crown className="mr-2 h-4 w-4" />
              <span>Nâng cấp Pro</span>
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <Sun className="h-4 w-4 mr-2 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                <Moon className="absolute h-4 w-4 mr-2 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                <span>Chủ đề</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuPortal>
                <DropdownMenuSubContent>
                  <DropdownMenuItem onClick={() => setTheme('light')}>
                    Sáng
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setTheme('dark')}>
                    Tối
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setTheme('system')}>
                    Hệ thống
                  </DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuPortal>
            </DropdownMenuSub>
            <DropdownMenuItem onSelect={() => setSettingsOpen(true)}>
              <Settings className="mr-2 h-4 w-4" />
              <span>Cài đặt</span>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem onSelect={() => setLogoutAlertOpen(true)}>
            <LogOut className="mr-2 h-4 w-4" />
            <span>Đăng xuất</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    )
  }

  return (
    <>
      <header className="sticky top-0 z-30 flex h-16 items-center gap-2 sm:gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="md:hidden" onClick={toggleSidebar}>
            <Menu className="h-6 w-6" />
            <span className="sr-only">Chuyển đổi thanh bên</span>
          </Button>
        </div>

        <div className="flex-1 flex justify-center px-4">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={placeholder}
              className="pl-10 h-9"
              onFocus={() => setSearchOpen(true)}
              readOnly
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-1 sm:gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                  <Bell className="h-5 w-5" />
                  <span className="absolute top-2 right-2.5 block h-2 w-2 rounded-full bg-primary" />
                  <span className="sr-only">Thông báo</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80">
                <DropdownMenuLabel>Thông báo</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {notifications.slice(0, 2).map((notification, index) => (
                  <DropdownMenuItem key={index} onSelect={() => setSelectedNotification(notification)}>
                    <div className="flex flex-col">
                      <p className="font-medium">{notification.title}</p>
                      <p className="text-xs text-muted-foreground">{notification.description}</p>
                    </div>
                  </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator />
                <DropdownMenuItem className="justify-center text-sm text-muted-foreground" onSelect={() => setAllNotificationsOpen(true)}>
                  Xem tất cả
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

          {renderUserMenu()}
        </div>
      </header>
      <AuthDialog open={isAuthDialogOpen} onOpenChange={setAuthDialogOpen} onAuthSuccess={onAuthSuccess} />
      {user && <UserProfile open={isProfileOpen} onOpenChange={setProfileOpen} />}
      <AppSettings open={isSettingsOpen} onOpenChange={setSettingsOpen} />
      <SearchDialog open={isSearchOpen} onOpenChange={setSearchOpen} />

      <Dialog open={isAllNotificationsOpen} onOpenChange={setAllNotificationsOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Tất cả thông báo</DialogTitle>
            <DialogDescription>
              Đây là danh sách tất cả các thông báo của bạn.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4 space-y-4">
             {notifications.map((notification, index) => (
                <div key={index} className="flex flex-col p-2 border-b">
                    <p className="font-medium">{notification.title}</p>
                    <p className="text-sm text-muted-foreground">{notification.description}</p>
                </div>
             ))}
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button">Đóng</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      <Dialog open={!!selectedNotification} onOpenChange={() => setSelectedNotification(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedNotification?.title}</DialogTitle>
            <DialogDescription>
              {selectedNotification?.description}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button">Đóng</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isUpgradeProOpen} onOpenChange={setUpgradeProOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 font-headline text-2xl">
              <Crown className="text-yellow-500" /> Nâng cấp lên HarmonyHub Pro
            </DialogTitle>
            <DialogDescription>
              Mở khóa các tính năng độc quyền và hỗ trợ các nghệ sĩ bạn yêu thích.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4 grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="flex flex-col">
              <CardHeader>
                <CardTitle>Hàng tháng</CardTitle>
                <CardDescription>Thanh toán hàng tháng, hủy bất cứ lúc nào.</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="text-4xl font-bold">59.000₫<span className="text-lg font-normal text-muted-foreground">/tháng</span></div>
                <ul className="mt-4 list-disc list-inside space-y-2 text-sm">
                    <li>Nghe nhạc không quảng cáo</li>
                    <li>Tải nhạc về để nghe ngoại tuyến</li>
                    <li>Chất lượng âm thanh cao nhất</li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" onClick={() => handleUpgradeClick("Hàng tháng")}>Chọn gói tháng</Button>
              </CardFooter>
            </Card>
            <Card className={cn("flex flex-col border-primary shadow-lg shadow-primary/20")}>
              <CardHeader>
                <CardTitle>Hàng năm</CardTitle>
                <CardDescription>Tiết kiệm 20% với thanh toán hàng năm.</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="text-4xl font-bold">590.000₫<span className="text-lg font-normal text-muted-foreground">/năm</span></div>
                <ul className="mt-4 list-disc list-inside space-y-2 text-sm">
                    <li>Mọi thứ trong gói tháng</li>
                    <li>Truy cập sớm các bản phát hành mới</li>
                    <li>Huy hiệu Pro độc quyền</li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button variant="draw-border" className="w-full" onClick={() => handleUpgradeClick("Hàng năm")}>Chọn gói năm</Button>
              </CardFooter>
            </Card>
          </div>
        </DialogContent>
      </Dialog>
      <Dialog open={isPaymentOpen} onOpenChange={setPaymentOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Hoàn tất thanh toán</DialogTitle>
            <DialogDescription>
              Bạn đang nâng cấp lên gói {selectedPlan}. Vui lòng nhập thông tin thanh toán của bạn.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handlePaymentSubmit}>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="card-number">Số thẻ</Label>
                <div className="relative">
                  <Input id="card-number" placeholder="0000 0000 0000 0000" required />
                  <CreditCard className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="grid gap-2 col-span-2">
                  <Label htmlFor="expiry-date">Ngày hết hạn</Label>
                  <Input id="expiry-date" placeholder="MM / YY" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="cvc">CVC</Label>
                  <Input id="cvc" placeholder="123" required />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="card-name">Tên trên thẻ</Label>
                <Input id="card-name" placeholder="Tên đầy đủ của bạn" required />
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                  <Button type="button" variant="secondary">Hủy</Button>
              </DialogClose>
              <Button type="submit">Thanh toán ngay</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      <AlertDialog open={isLogoutAlertOpen} onOpenChange={setLogoutAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Bạn có chắc chắn muốn đăng xuất không?</AlertDialogTitle>
            <AlertDialogDescription>
              Bạn sẽ được làm mới trang.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Hủy</AlertDialogCancel>
            <AlertDialogAction onClick={handleLogout}>
              Đăng xuất
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

    