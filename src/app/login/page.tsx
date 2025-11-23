'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Music2, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/firebase';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  GoogleAuthProvider,
  signInWithPopup,
  AuthError
} from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

export default function LoginPage() {
  const [isForgotPasswordOpen, setForgotPasswordOpen] = useState(false);
  const [isSignUpOpen, setSignUpOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const auth = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const handleAuthError = (err: any) => {
    setIsLoading(false);
    const authError = err as AuthError;
    console.error(authError);
    switch (authError.code) {
      case 'auth/user-not-found':
      case 'auth/wrong-password':
        setError('Email hoặc mật khẩu không hợp lệ.');
        break;
      case 'auth/email-already-in-use':
        setError('Địa chỉ email này đã được sử dụng.');
        break;
      case 'auth/weak-password':
        setError('Mật khẩu quá yếu. Vui lòng sử dụng ít nhất 6 ký tự.');
        break;
      default:
        setError('Đã có lỗi xảy ra. Vui lòng thử lại.');
    }
  };
  
  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push('/');
      toast({ title: 'Đăng nhập thành công!' });
    } catch (err) {
      handleAuthError(err);
    }
  };

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    setError(null);
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      router.push('/');
      toast({ title: 'Đăng nhập thành công!' });
    } catch (err) {
      handleAuthError(err);
    }
  };

  const handleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    const formData = new FormData(e.currentTarget);
    const name = formData.get('signup-name') as string;
    const email = formData.get('signup-email') as string;
    const password = formData.get('signup-password') as string;
    const confirmPassword = formData.get('signup-confirm-password') as string;

    if (password !== confirmPassword) {
      setError('Mật khẩu không khớp.');
      setIsLoading(false);
      return;
    }

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      // We can also update the profile here with the name, but onAuthStateChanged will handle redirection
      setSignUpOpen(false);
      router.push('/');
      toast({ title: 'Tạo tài khoản thành công! Chào mừng bạn đến với HarmonyHub.' });
    } catch (err) {
      handleAuthError(err);
    }
  };

  const handlePasswordReset = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    const formData = new FormData(e.currentTarget);
    const email = formData.get('reset-email') as string;

    try {
      await sendPasswordResetEmail(auth, email);
      setForgotPasswordOpen(false);
      toast({
        title: 'Đã gửi liên kết đặt lại mật khẩu',
        description: 'Vui lòng kiểm tra hộp thư của bạn.',
      });
    } catch (err) {
      handleAuthError(err);
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <>
      <div className="relative flex min-h-screen w-full flex-col items-center justify-center bg-background">
        <Image
            src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
            alt="Background"
            fill
            objectFit="cover"
            className="absolute inset-0 -z-20 h-full w-full"
            data-ai-hint="concert background"
            priority
        />
        <div className="absolute inset-0 -z-10 h-full w-full bg-black/50 backdrop-blur-md"></div>
        
        <div className="z-10 mb-8 flex items-center gap-2 text-white">
          <Music2 className="h-8 w-8 text-primary" />
          <h1 className="font-headline text-4xl font-bold">HarmonyHub</h1>
        </div>
        <Card className="z-10 w-full max-w-sm border-white/10 bg-card/60 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Đăng nhập</CardTitle>
            <CardDescription>
              Nhập email của bạn dưới đây để đăng nhập vào tài khoản của bạn
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin}>
              <div className="grid gap-4">
                {error && (
                  <p className="text-sm text-destructive bg-destructive/20 p-3 rounded-md">{error}</p>
                )}
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="m@example.com"
                    required
                    disabled={isLoading}
                  />
                </div>
                <div className="grid gap-2">
                  <div className="flex items-center">
                    <Label htmlFor="password">Mật khẩu</Label>
                    <Button
                      type="button"
                      variant="link"
                      className="ml-auto h-auto p-0 text-sm underline"
                      onClick={() => setForgotPasswordOpen(true)}
                    >
                      Quên mật khẩu?
                    </Button>
                  </div>
                  <Input id="password" name="password" type="password" required disabled={isLoading}/>
                </div>
                <Button type="submit" className="w-full" variant="draw-border" disabled={isLoading}>
                  {isLoading ? <Loader2 className="animate-spin" /> : 'Đăng nhập'}
                </Button>
              </div>
            </form>
            <div className="relative my-4">
              <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground">Hoặc tiếp tục với</span>
              </div>
            </div>
            <Button variant="aurora-border" className="w-full" onClick={handleGoogleSignIn} disabled={isLoading}>
              {isLoading ? <Loader2 className="animate-spin" /> : 'Đăng nhập với Google'}
            </Button>
            <div className="mt-4 text-center text-sm">
              Chưa có tài khoản?{' '}
              <Button
                variant="link"
                className="p-0 h-auto text-sm underline"
                onClick={() => setSignUpOpen(true)}
              >
                Đăng ký
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Dialog open={isForgotPasswordOpen} onOpenChange={setForgotPasswordOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Quên mật khẩu</DialogTitle>
            <DialogDescription>
              Nhập địa chỉ email của bạn. Chúng tôi sẽ gửi cho bạn một liên kết để đặt lại mật khẩu.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handlePasswordReset}>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="reset-email" className="text-right">
                  Email
                </Label>
                <Input
                  id="reset-email"
                  name="reset-email"
                  type="email"
                  placeholder="m@example.com"
                  className="col-span-3"
                  required
                />
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="secondary">
                  Hủy
                </Button>
              </DialogClose>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? <Loader2 className="animate-spin" /> : 'Gửi liên kết'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={isSignUpOpen} onOpenChange={setSignUpOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Tạo tài khoản</DialogTitle>
            <DialogDescription>
              Điền thông tin dưới đây để tạo tài khoản mới.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSignUp}>
            <div className="grid gap-4 py-4">
              {error && (
                  <p className="text-sm text-destructive bg-destructive/20 p-3 rounded-md">{error}</p>
              )}
              <div className="grid gap-2">
                <Label htmlFor="signup-name">Tên</Label>
                <Input id="signup-name" name="signup-name" placeholder="Tên của bạn" required disabled={isLoading} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="signup-email">Email</Label>
                <Input
                  id="signup-email"
                  name="signup-email"
                  type="email"
                  placeholder="m@example.com"
                  required
                  disabled={isLoading}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="signup-password">Mật khẩu</Label>
                <Input id="signup-password" name="signup-password" type="password" required disabled={isLoading} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="signup-confirm-password">Xác nhận mật khẩu</Label>
                <Input id="signup-confirm-password" name="signup-confirm-password" type="password" required disabled={isLoading} />
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="secondary">
                  Hủy
                </Button>
              </DialogClose>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? <Loader2 className="animate-spin" /> : 'Đăng ký'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
