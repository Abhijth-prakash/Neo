import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import {
    User,
    Mail,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
    Sparkles
} from 'lucide-react';
import axios from 'axios';
import { registerUser } from '../api/authApi';
import GoogleLoginButton from '../components/GoogleLoginButton';

interface RegisterFormData {
    name: string;
    email: string;
    password: string;
}

const Register = () => {
    const navigate = useNavigate();

    const [serverError, setServerError] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm<RegisterFormData>();

    const onSubmit = async (data: RegisterFormData) => {
        try {
            setServerError('');
            await registerUser(data);
            navigate('/');
        } catch (error) {
            if (axios.isAxiosError(error)) {
                setServerError(
                    error.response?.data?.message || 'Registration failed'
                );
            } else {
                setServerError('Something went wrong');
            }
        }
    };

    return (
        <div className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-[#f6f5ff] p-4 md:p-8">

            {/* Background glow */}
            <div className="pointer-events-none absolute -top-32 -left-32 h-[420px] w-[420px] rounded-full bg-violet-200/60 blur-3xl" />

            <div className="pointer-events-none absolute -bottom-40 right-1/3 h-[460px] w-[460px] rounded-full bg-sky-200/60 blur-3xl" />

            <div className="pointer-events-none absolute top-1/3 right-1/4 h-[260px] w-[260px] rounded-full bg-pink-100/70 blur-3xl" />

            {/* Main container */}
            <div className="relative grid w-full max-w-[1100px] grid-cols-1 overflow-hidden rounded-[32px] border border-white bg-white/70 p-3 shadow-[0_30px_80px_rgba(110,90,200,0.15)] backdrop-blur-xl md:grid-cols-2">

                {/* LEFT PANEL */}
                <div className="relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-[24px] bg-gradient-to-br from-white via-[#f0ecfd] to-[#dde8fb] px-8 py-10 md:min-h-[700px] md:px-12 md:py-12">

                    {/* Background decoration */}
                    <div className="pointer-events-none absolute left-1/2 top-[20%] h-[350px] w-[350px] -translate-x-1/2 rounded-full border border-white/70" />

                    <div className="pointer-events-none absolute left-1/2 top-[26%] h-[270px] w-[270px] -translate-x-1/2 rounded-full border border-white/70" />

                    <div className="pointer-events-none absolute left-1/2 top-[32%] h-[190px] w-[190px] -translate-x-1/2 rounded-full border border-white/70" />

                    {/* Brand */}
                    <div className="relative z-10">
                        <Link
                            to="/"
                            className="text-[28px] font-semibold tracking-[-1.5px] text-[#1d1a33]"
                        >
                            neo<span className="text-[#7c6af0]">.</span>
                        </Link>

                        <p className="mt-3 text-[10px] uppercase tracking-[3px] text-[#9b97b8]">
                            Your personal AI assistant
                        </p>
                    </div>

                    {/* Center content */}
                    <div className="relative z-10 my-12 flex flex-col items-center text-center">

                        <h1
                            className="text-[48px] leading-[1.02] tracking-[-2px] text-[#1d1a33] md:text-[64px]"
                            style={{
                                fontFamily: '"Instrument Serif", Georgia, serif'
                            }}
                        >
                            Conversations
                            <br />

                            <span className="text-[#7c6af0]">
                                without limits.
                            </span>
                        </h1>

                        <p className="mt-6 max-w-[300px] text-sm leading-6 text-[#8b87a8]">
                            Explore ideas, ask questions and discover a
                            smarter way to work with your personal AI
                            assistant.
                        </p>

                        {/* Chat preview */}
                        <div className="mt-10 w-full max-w-[340px] rounded-[24px] border border-white bg-white/70 p-5 text-left shadow-[0_15px_40px_rgba(110,90,200,0.12)] backdrop-blur-xl">

                            {/* Preview header */}
                            <div className="flex items-center gap-3 border-b border-[#e8e4f5] pb-4">

                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#8b7cf6] to-[#6d5ae6] text-white shadow-md">
                                    <Sparkles size={19} />
                                </div>

                                <div>
                                    <p className="text-sm font-semibold text-[#1d1a33]">
                                        Neo Assistant
                                    </p>

                                    <p className="text-[10px] text-[#8b87a8]">
                                        Always here to help
                                    </p>
                                </div>

                                <div className="ml-auto h-2 w-2 rounded-full bg-emerald-400" />
                            </div>

                            {/* Preview messages */}
                            <div className="space-y-4 pt-5">

                                <div className="max-w-[85%] rounded-2xl rounded-bl-md bg-[#f0ecfd] p-3">
                                    <p className="text-xs leading-5 text-[#4d4670]">
                                        Hey! Welcome to Neo. What would
                                        you like to explore today?
                                    </p>
                                </div>

                                <div className="ml-auto max-w-[80%] rounded-2xl rounded-br-md bg-gradient-to-br from-[#8b7cf6] to-[#6d5ae6] p-3">
                                    <p className="text-xs leading-5 text-white">
                                        I'm ready to get started.
                                    </p>
                                </div>

                                {/* Typing indicator */}
                                <div className="flex items-center gap-1.5 pt-1">

                                    <div className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#7c6af0]" />

                                    <div className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#7c6af0]/60 [animation-delay:150ms]" />

                                    <div className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#7c6af0]/30 [animation-delay:300ms]" />

                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Left footer */}
                    <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 text-[10px] text-[#9b97b8]">
                        <span>© 2026 Neo</span>
                        <span>Built for better conversations.</span>
                    </div>
                </div>

                {/* RIGHT PANEL */}
                <div className="flex flex-col justify-between px-5 py-8 sm:px-10 md:px-14 md:py-10">

                    {/* Header */}
                    <div className="flex flex-wrap items-center justify-between gap-3">

                        <Link
                            to="/"
                            className="text-[27px] font-semibold tracking-[-1.5px] text-[#1d1a33]"
                        >
                            neo<span className="text-[#7c6af0]">.</span>
                        </Link>

                        <p className="text-xs text-[#8b87a8]">
                            Already a member?{' '}

                            <Link
                                to="/auth/login"
                                className="font-semibold text-[#7c6af0] transition hover:underline"
                            >
                                Sign in
                            </Link>
                        </p>
                    </div>

                    {/* Form container */}
                    <div className="mx-auto my-10 w-full max-w-[390px]">

                        {/* Form heading */}
                        <div className="mb-8">

                            <p className="mb-4 text-[10px] font-medium uppercase tracking-[3px] text-[#9b97b8]">
                                Get started with Neo
                            </p>

                            <h2
                                className="text-[48px] leading-[1.05] tracking-[-2px] text-[#1d1a33]"
                                style={{
                                    fontFamily: '"Instrument Serif", Georgia, serif'
                                }}
                            >
                                Create your
                                <br />

                                <span className="text-[#7c6af0]">
                                    account.
                                </span>
                            </h2>

                            <p className="mt-4 text-sm leading-6 text-[#8b87a8]">
                                Start your journey with your personal
                                AI assistant.
                            </p>
                        </div>

                        <form
                            onSubmit={handleSubmit(onSubmit)}
                            className="space-y-5"
                        >

                            {/* Full name */}
                            <div>
                                <label
                                    htmlFor="name"
                                    className="mb-2 block text-xs font-medium text-[#4d4670]"
                                >
                                    Full name
                                </label>

                                <div
                                    className={`flex items-center gap-3 rounded-full border bg-white/80 px-5 transition focus-within:border-[#8b7cf6] ${
                                        errors.name
                                            ? 'border-red-300'
                                            : 'border-[#e8e4f5]'
                                    }`}
                                >
                                    <User
                                        size={17}
                                        className="shrink-0 text-[#a5a1c0]"
                                    />

                                    <input
                                        id="name"
                                        type="text"
                                        autoComplete="name"
                                        placeholder="Enter your full name"
                                        className="h-[49px] min-w-0 flex-1 bg-transparent text-sm text-[#1d1a33] outline-none placeholder:text-[#a5a1c0]"
                                        {...register('name', {
                                            required: 'Name is required'
                                        })}
                                    />
                                </div>

                                {errors.name && (
                                    <p className="mt-2 px-2 text-xs text-red-500">
                                        {errors.name.message}
                                    </p>
                                )}
                            </div>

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
                                        autoComplete="new-password"
                                        placeholder="Create a password"
                                        className="h-[49px] min-w-0 flex-1 bg-transparent text-sm text-[#1d1a33] outline-none placeholder:text-[#a5a1c0]"
                                        {...register('password', {
                                            required: 'Password is required',
                                            minLength: {
                                                value: 6,
                                                message:
                                                    'Password must contain at least 6 characters'
                                            }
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

                            {/* Server error */}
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
                                className="mt-3 flex h-[50px] w-full items-center justify-center gap-3 rounded-full bg-gradient-to-br from-[#8b7cf6] to-[#6d5ae6] text-sm font-medium text-white shadow-[0_8px_25px_rgba(124,106,240,0.25)] transition hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {isSubmitting ? (
                                    <>
                                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />

                                        Creating account...
                                    </>
                                ) : (
                                    <>
                                        Create account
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

                        </form>

                        {/* Terms */}
                        <p className="mt-8 text-center text-[11px] leading-5 text-[#9b97b8]">
                            By creating an account, you agree to our
                            terms of service and privacy policy.
                        </p>
                    </div>

                    {/* Right footer */}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-[#9b97b8]">
                        <span>© 2026 Neo. All rights reserved.</span>
                        <span>Made for conversations.</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;