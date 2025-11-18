import Link from 'next/link';
import { Music2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function LoginPage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center bg-background">
      <div className="absolute inset-0 -z-10 h-full w-full bg-background bg-[radial-gradient(hsl(var(--primary))_1px,transparent_1px)] [background-size:16px_16px]"></div>
      <div className="mb-8 flex items-center gap-2 text-foreground">
        <Music2 className="h-8 w-8 text-primary" />
        <h1 className="font-headline text-4xl font-bold">HarmonyHub</h1>
      </div>
      <Card className="w-full max-w-sm bg-card/60 backdrop-blur-xl border-white/10">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Đăng nhập</CardTitle>
          <CardDescription>Nhập email của bạn dưới đây để đăng nhập vào tài khoản của bạn</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="m@example.com" required />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">Mật khẩu</Label>
                <Link href="#" className="ml-auto inline-block text-sm underline">
                  Quên mật khẩu?
                </Link>
              </div>
              <Input id="password" type="password" required />
            </div>
            <Button asChild type="submit" className="w-full" variant="draw-border">
              <Link href="/dashboard">Đăng nhập</Link>
            </Button>
            <div className="relative w-full p-px">
              <Button variant="aurora-border" className="w-full">
                Đăng nhập với Google
              </Button>
            </div>
          </div>
          <div className="mt-4 text-center text-sm">
            Chưa có tài khoản?{' '}
            <Link href="#" className="underline">
              Đăng ký
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
