import { Link } from 'react-router-dom';
import { LogOut, Play, RotateCcw, Trash2, UserMinus } from 'lucide-react';

export interface Profile {
    id: string;
    name: string;
    email: string;
}

interface SidebarProps {
    isLogged: boolean;
    profile: Profile | null;
    isConnected: boolean;
    onLogout: () => void;
    onCommand: (command: string) => void;
    onClear: () => void;
}

const COMMANDS = [
    { label: 'Start again', command: 'start again', icon: Play },
    { label: 'Reset conversation', command: 'reset', icon: RotateCcw },
    { label: 'Forget my name', command: 'forget my name', icon: UserMinus },
];

const Sidebar = ({
    isLogged,
    profile,
    isConnected,
    onLogout,
    onCommand,
    onClear,
}: SidebarProps) => {
    return (
        <aside className="hidden lg:flex w-[320px] shrink-0 flex-col gap-6 rounded-[32px] border border-white bg-white/70 backdrop-blur-xl p-6 shadow-[0_30px_80px_rgba(110,90,200,0.15)]">

            {/* Account */}
            <section>
                <p className="text-[10px] uppercase tracking-[3px] text-[#9b97b8] mb-3">
                    Account
                </p>

                {isLogged && profile ? (
                    <div className="rounded-3xl bg-[#f3f0fd] p-4">
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#8b7cf6] to-[#6d5ae6] text-base font-semibold text-white">
                                {profile.name.charAt(0).toUpperCase()}
                            </div>

                            <div className="min-w-0">
                                <p className="truncate text-sm font-medium text-[#1d1a33]">
                                    {profile.name}
                                </p>
                                <p className="truncate text-xs text-[#8b87a8]">
                                    {profile.email}
                                </p>
                            </div>
                        </div>

                        <button
                            onClick={onLogout}
                            className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-[#ddd7f7] bg-white py-2.5 text-sm text-[#4d4670] transition hover:bg-[#faf9ff]"
                        >
                            <LogOut size={15} />
                            Logout
                        </button>
                    </div>
                ) : (
                    <div className="rounded-3xl bg-[#f3f0fd] p-4">
                        <p className="text-sm font-medium text-[#1d1a33]">
                            Chatting as guest
                        </p>
                        <p className="mt-1 text-xs leading-5 text-[#8b87a8]">
                            Log in or create an account to save your profile.
                        </p>

                        <div className="mt-4 flex gap-2">
                            <Link
                                to="/auth/login"
                                className="flex-1 rounded-full border border-[#ddd7f7] bg-white py-2.5 text-center text-sm text-[#4d4670] transition hover:bg-[#faf9ff]"
                            >
                                Login
                            </Link>
                            <Link
                                to="/auth/register"
                                className="flex-1 rounded-full bg-[#1d1a33] py-2.5 text-center text-sm font-medium text-white transition hover:bg-[#35305a]"
                            >
                                Register
                            </Link>
                        </div>
                    </div>
                )}
            </section>

            {/* Status */}
            <section>
                <p className="text-[10px] uppercase tracking-[3px] text-[#9b97b8] mb-3">
                    Status
                </p>

                <div className="flex items-center gap-2 text-sm text-[#2b2745]">
                    <span
                        className={`h-2 w-2 rounded-full ${
                            isConnected ? 'bg-emerald-400' : 'bg-gray-300'
                        }`}
                    />
                    {isConnected ? 'Connected to Neo' : 'Connecting...'}
                </div>
            </section>

            {/* Commands */}
            <section>
                <p className="text-[10px] uppercase tracking-[3px] text-[#9b97b8] mb-3">
                    Commands
                </p>

                <div className="space-y-2">
                    {COMMANDS.map(({ label, command, icon: Icon }) => (
                        <button
                            key={command}
                            onClick={() => onCommand(command)}
                            className="flex w-full items-center gap-3 rounded-2xl border border-transparent bg-white/60 px-4 py-3 text-left text-sm text-[#2b2745] transition hover:border-[#e4def9] hover:bg-white"
                        >
                            <Icon size={15} className="text-[#7c6af0]" />
                            {label}
                        </button>
                    ))}
                </div>
            </section>

            {/* Clear chat */}
            <button
                onClick={onClear}
                className="mt-auto flex items-center justify-center gap-2 rounded-full border border-[#ddd7f7] py-3 text-sm text-[#6d5ae6] transition hover:bg-[#f3f0fd]"
            >
                <Trash2 size={15} />
                Clear chat
            </button>
        </aside>
    );
};

export default Sidebar;