'use client';

import { useState } from 'react';
import { Loader2, Music2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth, useFirestore } from '@/firebase';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  GoogleAuthProvider,
  signInWithPopup,
  AuthError,
  updateProfile
} from 'firebase/auth';
import { useToast } from '@/hooks/use-toast';
import { doc } from 'firebase/firestore';
import { setDocumentNonBlocking } from '@/firebase';
import { useRouter } from 'next/navigation';

interface AuthDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAuthSuccess?: () => void;
}

export function AuthDialog({ open, onOpenChange, onAuthSuccess }: AuthDialogProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('login');

  const auth = useAuth();
  const firestore = useFirestore();
  const { toast } = useToast();
  const router = useRouter();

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

  const handleSuccessfulAuth = () => {
    toast({ title: 'Thành công!', description: 'Chào mừng bạn đến với HarmonyHub.' });
    if(onAuthSuccess) {
      onAuthSuccess();
    } else {
      onOpenChange(false);
    }
    router.refresh(); // Refresh the page to update user state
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
      handleSuccessfulAuth();
    } catch (err) {
      handleAuthError(err);
    }
  };

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    setError(null);
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
       // Create user profile document if it's a new user
      const userDocRef = doc(firestore, 'users', user.uid);
      setDocumentNonBlocking(userDocRef, {
        id: user.uid,
        displayName: user.displayName,
        email: user.email,
        avatarUrl: user.photoURL,
        createdAt: new Date().toISOString(),
      }, { merge: true });
      handleSuccessfulAuth();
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
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      // Update profile and create user document in Firestore
      await updateProfile(user, { displayName: name });
      const userDocRef = doc(firestore, 'users', user.uid);
      setDocumentNonBlocking(userDocRef, {
        id: user.uid,
        displayName: name,
        email: user.email,
        createdAt: new Date().toISOString(),
      }, { merge: false });
      
      handleSuccessfulAuth();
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
      toast({
        title: 'Đã gửi liên kết đặt lại mật khẩu',
        description: 'Vui lòng kiểm tra hộp thư của bạn.',
      });
      setActiveTab('login'); // Switch back to login tab
    } catch (err) {
      handleAuthError(err);
    } finally {
      setIsLoading(false);
    }
  };
  
  const onTabChange = (value: string) => {
    setError(null);
    setIsLoading(false);
    setActiveTab(value);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-card/80 backdrop-blur-xl">
        <DialogHeader className="items-center text-center">
          <Music2 className="h-8 w-8 text-primary mb-2" />
          <DialogTitle className="font-headline text-3xl">Chào mừng đến HarmonyHub</DialogTitle>
          <DialogDescription>
            Đăng nhập hoặc tạo tài khoản để bắt đầu.
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={onTabChange} className="w-full">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="login">Đăng nhập</TabsTrigger>
                <TabsTrigger value="signup">Đăng ký</TabsTrigger>
            </TabsList>
            
            {/* Login Tab */}
            <TabsContent value="login">
                <form onSubmit={handleLogin}>
                <div className="grid gap-4 py-4">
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
                    <Label htmlFor="password">Mật khẩu</Label>
                    <Input id="password" name="password" type="password" required disabled={isLoading}/>
                    </div>
                    <Button type="submit" className="w-full" variant="draw-border" disabled={isLoading}>
                    {isLoading ? <Loader2 className="animate-spin" /> : 'Đăng nhập'}
                    </Button>
                </div>
                </form>
                <div className="relative my-2">
                    <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-card px-2 text-muted-foreground">Hoặc</span>
                    </div>
                </div>
                 <Button variant="aurora-border" className="w-full mb-2" onClick={handleGoogleSignIn} disabled={isLoading}>
                    {isLoading ? <Loader2 className="animate-spin" /> : 'Tiếp tục với Google'}
                </Button>
                 <Button
                    variant="link"
                    className="p-0 h-auto text-sm underline w-full"
                    onClick={() => setActiveTab('forgot-password')}
                    >
                    Quên mật khẩu?
                </Button>
            </TabsContent>
            
            {/* SignUp Tab */}
            <TabsContent value="signup">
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
                     <Button type="submit" className="w-full mt-2" variant="draw-border" disabled={isLoading}>
                        {isLoading ? <Loader2 className="animate-spin" /> : 'Tạo tài khoản'}
                    </Button>
                    </div>
                </form>
            </TabsContent>

            {/* Forgot Password Tab */}
            <TabsContent value="forgot-password">
                <form onSubmit={handlePasswordReset}>
                    <div className="grid gap-4 py-4">
                         {error && (
                            <p className="text-sm text-destructive bg-destructive/20 p-3 rounded-md">{error}</p>
                        )}
                        <p className="text-sm text-muted-foreground">
                        Nhập email của bạn. Chúng tôi sẽ gửi một liên kết để đặt lại mật khẩu của bạn.
                        </p>
                        <div className="grid gap-2">
                            <Label htmlFor="reset-email">Email</Label>
                            <Input
                            id="reset-email"
                            name="reset-email"
                            type="email"
                            placeholder="m@example.com"
                            required
                            disabled={isLoading}
                            />
                        </div>
                        <Button type="submit" className="w-full mt-2" variant="draw-border" disabled={isLoading}>
                            {isLoading ? <Loader2 className="animate-spin" /> : 'Gửi liên kết đặt lại'}
                        </Button>
                         <Button
                            variant="link"
                            className="p-0 h-auto text-sm underline w-full"
                            onClick={() => setActiveTab('login')}
                            >
                            Quay lại đăng nhập
                        </Button>
                    </div>
                </form>
            </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
