import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from '../api/authApi';

interface LoginFormData {
    email: string;
    password: string;
}

const Login = () => {
    const navigate = useNavigate();
    const [serverError, setServerError] = useState('');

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
        } catch (error: any) {
            setServerError(error.response?.data?.message || 'Login failed');
        }
    };

    return (
        <div className="min-h-screen bg-[#e9e6e2] flex items-center justify-center p-4">
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="w-full max-w-[390px] bg-white rounded-3xl p-10 space-y-6"
            >
                <h2 className="text-[34px] font-medium tracking-[-1.5px] text-[#25211f]">
                    Sign in
                </h2>

                <div>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        className="w-full h-[49px] rounded-full border border-[#e7e4e1] px-5 text-sm outline-none focus:border-[#a78b78]"
                        {...register('email', { required: 'Email is required' })}
                    />
                    {errors.email && (
                        <p className="text-red-500 text-xs mt-2">{errors.email.message}</p>
                    )}
                </div>

                <div>
                    <input
                        type="password"
                        placeholder="Enter your password"
                        className="w-full h-[49px] rounded-full border border-[#e7e4e1] px-5 text-sm outline-none focus:border-[#a78b78]"
                        {...register('password', { required: 'Password is required' })}
                    />
                    {errors.password && (
                        <p className="text-red-500 text-xs mt-2">{errors.password.message}</p>
                    )}
                </div>

                {serverError && (
                    <p className="text-red-500 text-xs">{serverError}</p>
                )}

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-[49px] rounded-full bg-[#a45e3e] hover:bg-[#884b32] text-white text-sm font-medium disabled:opacity-60"
                >
                    {isSubmitting ? 'Signing in...' : 'Sign in'}
                </button>

                <p className="text-xs text-center text-[#77716d]">
                    New here?{' '}
                    <Link to="/register" className="text-[#a45e3e] font-medium">
                        Create account
                    </Link>
                </p>
            </form>
        </div>
    );
};

export default Login;