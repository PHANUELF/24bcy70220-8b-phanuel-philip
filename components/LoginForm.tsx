'use client';

import Link from 'next/link';
import { useForm } from 'react-hook-form';

type LoginData = {
  email: string;
  password: string;
};

export default function LoginForm() {
  const { register, handleSubmit } = useForm<LoginData>();

  const onSubmit = (data: LoginData) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-7">
      <div>
        <label
          htmlFor="email"
          className="block text-orange-300 text-lg font-medium mb-3"
        >
          Email:
        </label>
        <input
          id="email"
          type="email"
          placeholder="Enter your email"
          {...register('email')}
          className="w-full rounded-xl bg-white/90 px-5 py-4 text-lg text-gray-800 placeholder:text-gray-400 outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="password"
          className="block text-orange-300 text-lg font-medium mb-3"
        >
          Password:
        </label>
        <input
          id="password"
          type="password"
          placeholder="Enter your password"
          {...register('password')}
          className="w-full rounded-xl bg-white/90 px-5 py-4 text-lg text-gray-800 placeholder:text-gray-400 outline-none"
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-xl bg-indigo-500 py-4 text-xl font-bold text-white transition hover:bg-indigo-600"
      >
        Login
      </button>

      <p className="text-center text-base text-orange-200">
        Don&apos;t have an account?{' '}
        <Link href="/register" className="font-semibold text-blue-400 hover:underline">
          Register here
        </Link>
      </p>
    </form>
  );
}