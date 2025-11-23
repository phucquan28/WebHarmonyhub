'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Music2 } from 'lucide-react';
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

export default function LoginPage() {
  const [isForgotPasswordOpen, setForgotPasswordOpen] = useState(false);
  const [isSignUpOpen, setSignUpOpen] = useState(false);

  return (
    <>
      <div className="relative flex min-h-screen w-full flex-col items-center justify-center bg-background">
        <Image
            src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
            alt="Background"
            layout="fill"
            objectFit="cover"
            className="absolute inset-0 -z-20 h-full w-full"
            data-ai-hint="concert background"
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
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password">Mật khẩu</Label>
                  <Button
                    variant="link"
                    className="ml-auto h-auto p-0 text-sm underline"
                    onClick={() => setForgotPasswordOpen(true)}
                  >
                    Quên mật khẩu?
                  </Button>
                </div>
                <Input id="password" type="password" required />
              </div>
              <Button asChild type="submit" className="w-full" variant="draw-border">
                <Link href="/">Đăng nhập</Link>
              </Button>
              <div className="relative w-full p-px">
                <Button variant="aurora-border" className="w-full">
                  Đăng nhập với Google
                </Button>
              </div>
            </div>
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
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="reset-email" className="text-right">
                Email
              </Label>
              <Input
                id="reset-email"
                type="email"
                placeholder="m@example.com"
                className="col-span-3"
              />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="secondary">
                Hủy
              </Button>
            </DialogClose>
            <Button type="submit">Gửi liên kết</Button>
          </DialogFooter>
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
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="signup-name">Tên</Label>
              <Input id="signup-name" placeholder="Tên của bạn" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="signup-email">Email</Label>
              <Input
                id="signup-email"
                type="email"
                placeholder="m@example.com"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="signup-password">Mật khẩu</Label>
              <Input id="signup-password" type="password" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="signup-confirm-password">Xác nhận mật khẩu</Label>
              <Input id="signup-confirm-password" type="password" required />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="secondary">
                Hủy
              </Button>
            </DialogClose>
            <Button type="submit">Đăng ký</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
