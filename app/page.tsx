import LoginForm from '@/components/LoginForm';

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl border border-white/20 bg-black/25 backdrop-blur-xl shadow-2xl p-8">
        <h1 className="text-white text-5xl font-extrabold text-center mb-10">
          Login
        </h1>
        <LoginForm />
      </div>
    </main>
  );
}