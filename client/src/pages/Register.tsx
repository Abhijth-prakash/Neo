
import React from 'react';
import { useForm } from 'react-hook-form';
import { registerUser } from '../api/authApi';

interface RegisterFormData {
    name: string;
    email: string;
    password: string;
}

const Register = () => {

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm<RegisterFormData>();

    const onSubmit = async (data: RegisterFormData) => {
        try {
            const response = await registerUser(data);

            console.log('Registration successful:', response);

        } catch (error) {
            console.error('Registration failed:', error);
        }
    };

    return (
        <div>
            <h1>Create Account</h1>

            <form onSubmit={handleSubmit(onSubmit)}>

                <div>
                    <label>Name</label>
                    <input
                        type="text"
                        {...register('name', {
                            required: 'Name is required'
                        })}
                    />
                    {errors.name && <p>{errors.name.message}</p>}
                </div>

                <div>
                    <label>Email</label>
                    <input
                        type="email"
                        {...register('email', {
                            required: 'Email is required'
                        })}
                    />
                    {errors.email && <p>{errors.email.message}</p>}
                </div>

                <div>
                    <label>Password</label>
                    <input
                        type="password"
                        {...register('password', {
                            required: 'Password is required',
                            minLength: {
                                value: 6,
                                message: 'Password must contain at least 6 characters'
                            }
                        })}
                    />
                    {errors.password && <p>{errors.password.message}</p>}
                </div>

                <button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Registering...' : 'Register'}
                </button>

            </form>
        </div>
    );
};

export default Register;
