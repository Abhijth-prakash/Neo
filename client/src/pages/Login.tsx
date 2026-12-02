import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import axios from 'axios';
import { loginUser } from '../api/authApi';
import GoogleLoginButton from '../components/GoogleLoginButton';

interface LoginFormData {
    email: string;
    password: string;
}

const Login = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const [serverError, setServerError] = useState(
        searchParams.get('error') === 'google_auth_failed'
            ? 'Google authentication failed. Please try again.'
            : ''
    );

    const [showPassword, setShowPassword] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm<LoginFormData>();

    const onSubmit = async (data: LoginFormData) => {
        try {
            setServerError('');
            await loginUser(data);
            navigate('/');
        } catch (error) {
            if (axios.isAxiosError(error)) {
                setServerError(
                    error.response?.data?.message || 'Login failed'
                );
            } else {
                setServerError('Something went wrong');
            }
        }
    };

    return (
        <div className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-[#f6f5ff] p-4">

            {/* Background glow */}
            <div className="pointer-events-none absolute -top-32 -left-32 h-[420px] w-[420px] rounded-full bg-violet-200/60 blur-3xl" />

            <div className="pointer-events-none absolute -bottom-40 right-1/3 h-[460px] w-[460px] rounded-full bg-sky-200/60 blur-3xl" />

            <div className="pointer-events-none absolute top-1/3 right-1/4 h-[260px] w-[260px] rounded-full bg-pink-100/70 blur-3xl" />

            {/* Login card */}
            <div className="relative w-full max-w-[440px] rounded-[32px] border border-white bg-white/70 p-3 shadow-[0_30px_80px_rgba(110,90,200,0.15)] backdrop-blur-xl">

                {/* Brand header */}
                <div className="rounded-[24px] bg-gradient-to-br from-white via-[#f0ecfd] to-[#dde8fb] px-8 py-8">

                    <Link
                        to="/"
                        className="inline-block text-[26px] font-semibold leading-none tracking-[-1px] text-[#1d1a33]"
                    >
                        neo<span className="text-[#7c6af0]">.</span>
                    </Link>

                    <p className="mt-6 text-[10px] uppercase tracking-[3px] text-[#9b97b8]">
                        Your personal AI assistant
                    </p>

                    <h1
                        className="mt-3 text-[48px] leading-[1.05] tracking-[-2px] text-[#1d1a33]"
                        style={{
                            fontFamily: '"Instrument Serif", Georgia, serif'
                        }}
                    >
                        Welcome
                        <br />
                        <span className="text-[#7c6af0]">
                            back.
                        </span>
                    </h1>

                    <p className="mt-4 text-sm leading-6 text-[#8b87a8]">
                        Sign in to continue your conversation with Neo.
                    </p>
                </div>

                {/* Login form */}
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-5 px-5 py-7 sm:px-7"
                >

                    {/* Email */}
                    <div>
                        <label
                            htmlFor="email"
                            className="mb-2 block text-xs font-medium text-[#4d4670]"
                        >
                            Email address
                        </label>

                        <div
                            className={`flex items-center gap-3 rounded-full border bg-white/80 px-5 transition focus-within:border-[#8b7cf6] ${
                                errors.email
                                    ? 'border-red-300'
                                    : 'border-[#e8e4f5]'
                            }`}
                        >
                            <Mail
                                size={17}
                                className="shrink-0 text-[#a5a1c0]"
                            />

                            <input
                                id="email"
                                type="email"
                                autoComplete="email"
                                placeholder="Enter your email"
                                className="h-[49px] min-w-0 flex-1 bg-transparent text-sm text-[#1d1a33] outline-none placeholder:text-[#a5a1c0]"
                                {...register('email', {
                                    required: 'Email is required'
                                })}
                            />
                        </div>

                        {errors.email && (
                            <p className="mt-2 px-2 text-xs text-red-500">
                                {errors.email.message}
                            </p>
                        )}
                    </div>

                    {/* Password */}
                    <div>
                        <label
                            htmlFor="password"
                            className="mb-2 block text-xs font-medium text-[#4d4670]"
                        >
                            Password
                        </label>

                        <div
                            className={`flex items-center gap-3 rounded-full border bg-white/80 px-5 transition focus-within:border-[#8b7cf6] ${
                                errors.password
                                    ? 'border-red-300'
                                    : 'border-[#e8e4f5]'
                            }`}
                        >
                            <Lock
                                size={17}
                                className="shrink-0 text-[#a5a1c0]"
                            />

                            <input
                                id="password"
                                type={showPassword ? 'text' : 'password'}
                                autoComplete="current-password"
                                placeholder="Enter your password"
                                className="h-[49px] min-w-0 flex-1 bg-transparent text-sm text-[#1d1a33] outline-none placeholder:text-[#a5a1c0]"
                                {...register('password', {
                                    required: 'Password is required'
                                })}
                            />

                            <button
                                type="button"
                                aria-label={
                                    showPassword
                                        ? 'Hide password'
                                        : 'Show password'
                                }
                                onClick={() =>
                                    setShowPassword((prev) => !prev)
                                }
                                className="shrink-0 text-[#a5a1c0] transition hover:text-[#7c6af0]"
                            >
                                {showPassword ? (
                                    <EyeOff size={17} />
                                ) : (
                                    <Eye size={17} />
                                )}
                            </button>
                        </div>

                        {errors.password && (
                            <p className="mt-2 px-2 text-xs text-red-500">
                                {errors.password.message}
                            </p>
                        )}
                    </div>

                    {/* Server and Google authentication errors */}
                    {serverError && (
                        <div
                            role="alert"
                            className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-xs text-red-500"
                        >
                            {serverError}
                        </div>
                    )}

                    {/* Submit button */}
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex h-[50px] w-full items-center justify-center gap-3 rounded-full bg-gradient-to-br from-[#8b7cf6] to-[#6d5ae6] text-sm font-medium text-white shadow-[0_8px_25px_rgba(124,106,240,0.25)] transition hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {isSubmitting ? (
                            <>
                                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                                Signing in...
                            </>
                        ) : (
                            <>
                                Sign in
                                <ArrowRight size={17} />
                            </>
                        )}
                    </button>

                    {/* Divider */}
                    <div className="flex items-center gap-4 py-1">
                        <div className="h-px flex-1 bg-[#e8e4f5]" />

                        <span className="text-xs text-[#9b97b8]">
                            or continue with
                        </span>

                        <div className="h-px flex-1 bg-[#e8e4f5]" />
                    </div>

                    {/* Google authentication */}
                    <GoogleLoginButton />

                    {/* Register link */}
                    <p className="pt-2 text-center text-xs text-[#8b87a8]">
                        New to Neo?{' '}

                        <Link
                            to="/auth/register"
                            className="font-semibold text-[#7c6af0] hover:underline"
                        >
                            Create an account
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default Login;