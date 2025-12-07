import Header from '@/components/header/Header';
import LoginForm from '@/components/auth/LoginForm';

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 flex flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-center px-6 pt-20 pb-8">
        <LoginForm />
      </main>
    </div>
  );
}