import React, { useState } from 'react';
import axios from 'axios';
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await axios.post('http://localhost:5000/api/login', {
        username,
        password,
      });

      // Tampilkan notifikasi sukses
      toast({
        title: "Login Berhasil! 🎉",
        description: `Selamat datang! Anda masuk sebagai ${response.data.role}.`,
      });

      // Di aplikasi nyata, simpan token dan redirect user
      // Contoh: localStorage.setItem('token', response.data.token);
      console.log('Token:', response.data.token);
      console.log('Role:', response.data.role);

      // Redirect berdasarkan role
      // window.location.href = `/${response.data.role}-dashboard`;

    } catch (error) {
      // Tampilkan notifikasi error
      const errorMessage = error.response?.data?.message || "Terjadi kesalahan saat login.";
      toast({
        variant: "destructive",
        title: "Login Gagal!",
        description: errorMessage,
      });
      console.error('Login error:', error.response?.data);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
      <Card className="w-[380px]">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Selamat Datang!</CardTitle>
          <CardDescription>Masuk untuk melanjutkan ke dashboard Anda</CardDescription>
        </CardHeader>
        <form onSubmit={handleLogin}>
          <CardContent>
            <div className="grid w-full items-center gap-4">
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  placeholder="Contoh: admin"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Password Anda"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Memproses...' : 'Masuk'}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
