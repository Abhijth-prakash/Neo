
import React from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../api/authApi';

interface RegisterFormData {
    name: string;
    email: string;
    password: string;
}

const Register = () => {

    const navigate = useNavigate();   // inside the component
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm<RegisterFormData>();

   const onSubmit = async (data: RegisterFormData) => {
    try {
        await registerUser(data);
        navigate('/');            
    } catch (error) {
        console.error('Registration failed:', error);
    }
};

    return (
        <div className="min-h-screen bg-[#e9e6e2] flex items-center justify-center p-4 md:p-8">

            <div className="w-full max-w-[1100px] min-h-[720px] grid grid-cols-1 md:grid-cols-2 rounded-[32px] overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.16)]">

                {/* LEFT PANEL */}
                <div className="relative bg-[#251f1d] text-white px-8 py-10 md:px-12 md:py-12 flex flex-col justify-between overflow-hidden min-h-[380px] md:min-h-[720px]">

                    {/* Background decoration */}
                    <div className="absolute w-[350px] h-[350px] rounded-full border border-white/[0.06] top-[25%] left-1/2 -translate-x-1/2" />
                    <div className="absolute w-[270px] h-[270px] rounded-full border border-white/[0.07] top-[31%] left-1/2 -translate-x-1/2" />
                    <div className="absolute w-[190px] h-[190px] rounded-full border border-white/[0.08] top-[36%] left-1/2 -translate-x-1/2" />

                    {/* Top text */}
                    <div className="relative z-10">
                        <p className="text-[11px] text-[#a9a09b] tracking-wide">
                            A smarter way to connect, communicate and create.
                        </p>
                    </div>

                    {/* Center content */}
                    <div className="relative z-10 flex flex-col items-center text-center my-12">

                        <h1 className="text-[42px] md:text-[54px] leading-[1.05] font-medium tracking-[-2.5px]">
                            Conversations
                            <br />
                            <span className="text-[#c9b7a9]">without limits.</span>
                        </h1>

                        <p className="text-sm text-[#a9a09b] mt-6 max-w-[280px] leading-6">
                            Your space for meaningful conversations.
                            Connect with people and experience a smarter way to chat.
                        </p>

                        {/* Chat preview */}
                        <div className="mt-12 w-full max-w-[320px] bg-[#302825] border border-white/[0.08] rounded-2xl p-5 text-left shadow-2xl">

                            <div className="flex items-center gap-3 border-b border-white/[0.08] pb-4">
                                <div className="w-9 h-9 rounded-full bg-[#9c8272] flex items-center justify-center text-sm font-semibold text-white">
                                    N
                                </div>

                                <div>
                                    <p className="text-sm font-medium">Neo Assistant</p>
                                    <p className="text-[10px] text-[#a9a09b]">Always here to help</p>
                                </div>

                                <div className="ml-auto w-2 h-2 rounded-full bg-[#8bba92]" />
                            </div>

                            <div className="space-y-4 pt-5">
                                <div className="bg-[#403632] rounded-xl rounded-tl-none p-3 max-w-[85%]">
                                    <p className="text-xs text-[#e8dfd9] leading-5">
                                        Hey! Welcome to Neo. What would you like to explore today?
                                    </p>
                                </div>

                                <div className="bg-[#a78b78] rounded-xl rounded-tr-none p-3 max-w-[75%] ml-auto">
                                    <p className="text-xs text-white leading-5">
                                        I'm ready to get started.
                                    </p>
                                </div>

                                <div className="flex items-center gap-2 pt-1">
                                    <div className="w-1.5 h-1.5 rounded-full bg-[#a78b78]" />
                                    <div className="w-1.5 h-1.5 rounded-full bg-[#a78b78]/60" />
                                    <div className="w-1.5 h-1.5 rounded-full bg-[#a78b78]/30" />
                                </div>
                            </div>

                        </div>
                    </div>

                    {/* Bottom text */}
                    <div className="relative z-10 flex justify-between items-center text-[10px] text-[#8f8580]">
                        <span>© 2026 Neo</span>
                        <span>Built for better conversations.</span>
                    </div>

                </div>

                {/* RIGHT PANEL */}
                <div className="bg-white px-8 py-10 md:px-16 md:py-12 flex flex-col justify-between min-h-[650px]">

                    {/* Header */}
                    <div className="flex justify-between items-center">
                        <Link to="/" className="text-[27px] font-semibold tracking-[-1.5px] text-[#24201e]">
                            neo<span className="text-[#a78b78]">.</span>
                        </Link>

                        <div className="text-xs text-[#77716d]">
                            Already a member?{' '}
                            <Link to="/login" className="text-[#a45e3e] font-medium hover:text-[#753d27] transition">
                                Sign in
                            </Link>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="w-full max-w-[390px] mx-auto my-12">

                        <div className="mb-10">
                            <p className="text-xs text-[#a78b78] font-medium tracking-[2px] uppercase mb-4">
                                Get started with Neo
                            </p>

                            <h2 className="text-[38px] md:text-[43px] font-medium tracking-[-2px] text-[#25211f]">
                                Create account
                            </h2>

                            <p className="text-sm text-[#918b87] mt-3">
                                Enter your details to create your account.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

                            {/* Name */}
                            <div>
                                <label className="block text-xs font-medium text-[#514b47] mb-2">
                                    Full name
                                </label>

                                <input
                                    type="text"
                                    placeholder="Enter your full name"
                                    className={`w-full h-[49px] rounded-full border ${
                                        errors.name ? 'border-red-400' : 'border-[#e7e4e1]'
                                    } px-5 text-sm text-[#25211f] placeholder:text-[#aaa39e] outline-none transition focus:border-[#a78b78]`}
                                    {...register('name', {
                                        required: 'Name is required'
                                    })}
                                />

                                {errors.name && (
                                    <p className="text-red-500 text-xs mt-2">
                                        {errors.name.message}
                                    </p>
                                )}
                            </div>

                            {/* Email */}
                            <div>
                                <label className="block text-xs font-medium text-[#514b47] mb-2">
                                    Email address
                                </label>

                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className={`w-full h-[49px] rounded-full border ${
                                        errors.email ? 'border-red-400' : 'border-[#e7e4e1]'
                                    } px-5 text-sm text-[#25211f] placeholder:text-[#aaa39e] outline-none transition focus:border-[#a78b78]`}
                                    {...register('email', {
                                        required: 'Email is required'
                                    })}
                                />

                                {errors.email && (
                                    <p className="text-red-500 text-xs mt-2">
                                        {errors.email.message}
                                    </p>
                                )}
                            </div>

                            {/* Password */}
                            <div>
                                <label className="block text-xs font-medium text-[#514b47] mb-2">
                                    Password
                                </label>

                                <input
                                    type="password"
                                    placeholder="Create a password"
                                    className={`w-full h-[49px] rounded-full border ${
                                        errors.password ? 'border-red-400' : 'border-[#e7e4e1]'
                                    } px-5 text-sm text-[#25211f] placeholder:text-[#aaa39e] outline-none transition focus:border-[#a78b78]`}
                                    {...register('password', {
                                        required: 'Password is required',
                                        minLength: {
                                            value: 6,
                                            message: 'Password must contain at least 6 characters'
                                        }
                                    })}
                                />

                                {errors.password && (
                                    <p className="text-red-500 text-xs mt-2">
                                        {errors.password.message}
                                    </p>
                                )}
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full h-[49px] rounded-full bg-[#a45e3e] hover:bg-[#884b32] text-white text-sm font-medium transition duration-200 disabled:opacity-60 disabled:cursor-not-allowed mt-3"
                            >
                                {isSubmitting ? 'Creating account...' : 'Create Account'}
                            </button>

                        </form>

                        <p className="text-[11px] text-center text-[#aaa39e] mt-8 leading-5">
                            By creating an account, you agree to our terms of service and privacy policy.
                        </p>

                    </div>

                    {/* Footer */}
                    <div className="flex justify-between items-center text-[10px] text-[#aaa39e]">
                        <span>© 2026 Neo. All rights reserved.</span>
                        <span>Made for conversations.</span>
                    </div>

                </div>

            </div>
        </div>
    );
};

export default Register;
