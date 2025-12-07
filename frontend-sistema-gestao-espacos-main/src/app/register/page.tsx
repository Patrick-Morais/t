import Header from '@/components/header/Header';
import RegisterForm from '@/components/auth/RegisterForm';

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 flex flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-center px-6 pt-20 pb-8">
        <RegisterForm />
      </main>
    </div>
  );
}