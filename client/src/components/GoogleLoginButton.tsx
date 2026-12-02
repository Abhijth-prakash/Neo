import { googleLogin } from '../api/authApi';

const GoogleLoginButton = () => {
    return (
        <button
            type="button"
            onClick={googleLogin}
            className="flex h-[50px] w-full items-center justify-center gap-3 rounded-full border border-[#e8e4f5] bg-white/80 text-sm font-medium text-[#4d4670] transition hover:border-[#8b7cf6] hover:bg-white hover:shadow-sm"
        >
            <svg width="19" height="19" viewBox="0 0 48 48">
                <path
                    fill="#4285F4"
                    d="M43.61 24.46c0-1.36-.12-2.66-.35-3.92H24v7.42h11a9.4 9.4 0 0 1-4.08 6.17v5.13h6.61c3.87-3.57 6.08-8.83 6.08-14.8z"
                />
                <path
                    fill="#34A853"
                    d="M24 44c5.51 0 10.13-1.83 13.51-4.74l-6.61-5.13c-1.83 1.23-4.17 1.96-6.9 1.96-5.32 0-9.83-3.59-11.44-8.42H5.73v5.29A20 20 0 0 0 24 44z"
                />
                <path
                    fill="#FBBC05"
                    d="M12.56 27.67a12 12 0 0 1 0-7.34v-5.29H5.73a20 20 0 0 0 0 17.92z"
                />
                <path
                    fill="#EA4335"
                    d="M24 11.91c3 0 5.69 1.03 7.81 3.05l5.85-5.85C34.12 5.81 29.5 4 24 4A20 20 0 0 0 5.73 15.04l6.83 5.29C14.17 15.5 18.68 11.91 24 11.91z"
                />
            </svg>

            Continue with Google
        </button>
    );
};

export default GoogleLoginButton;