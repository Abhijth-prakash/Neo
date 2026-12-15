import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, LogOut, Sparkles } from 'lucide-react';
import type { Message } from '../types/chat';
import socket from '../services/socket';
import { getProfile, logout } from '../api/authApi';
import Sidebar from '../components/Sidebar';
import type { Profile } from '../components/Sidebar';
import { getMessages } from '../api/messageApi';
import MarkdownRenderer from '../components/MarkdownRenderer';
import Loading from '../components/Loading';

const SUGGESTIONS = [
    { label: 'Say hi', message: 'hi' },
    { label: 'Who are you?', message: 'who are you' },
    { label: 'How are you?', message: 'how are you' },
    { label: "What's my name?", message: 'what is my name' },
];

function Chatapp() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [input, setInput] = useState('');
    const [isConnected, setIsConnected] = useState(false);
    const [isLogged, setIsLogged] = useState(false);
    const [profile, setProfile] = useState<Profile | null>(null);

    const scrollRef = useRef<HTMLDivElement>(null);

    // Socket connection
    useEffect(() => {
        const handleConnect = () => setIsConnected(true);

        const handleDisconnect = () => setIsConnected(false);

        const handleReceiveMessage = (message: string) => {
            setMessages((prev) => [
                ...prev,
                {
                    id: crypto.randomUUID(),
                    text: message,
                    sender: 'bot'
                },
            ]);
        };

        socket.on('connect', handleConnect);
        socket.on('disconnect', handleDisconnect);
        socket.on('receive-message', handleReceiveMessage);

        setIsConnected(socket.connected);

        socket.connect();

        return () => {
            socket.off('connect', handleConnect);
            socket.off('disconnect', handleDisconnect);
            socket.off('receive-message', handleReceiveMessage);
            socket.disconnect();
        };
    }, []);

    // Profile check and message history
    useEffect(() => {
        const checkAuth = async () => {
            try {
                const data = await getProfile();

                setProfile(data.user);
                setIsLogged(true);

                const messageData = await getMessages();

                if (messageData.messages?.length) {
                    setMessages(
                        messageData.messages.map((message: {
                            message: string;
                            sender: 'user' | 'bot';
                        }) => ({
                            id: crypto.randomUUID(),
                            text: message.message,
                            sender: message.sender
                        }))
                    );
                }

            } catch (error) {
                setProfile(null);
                setIsLogged(false);
            } finally {
                setIsLoading(false);
            }
        };

        checkAuth();
    }, []);

    // Automatically scroll to the latest message
    useEffect(() => {
        const frame = requestAnimationFrame(() => {
            const container = scrollRef.current;

            if (container) {
                container.scrollTo({
                    top: container.scrollHeight,
                    behavior: 'smooth'
                });
            }
        });

        return () => cancelAnimationFrame(frame);
    }, [messages, isLoading]);

    // Send message
    const sendMessage = (text?: string) => {
        const content = (text ?? input).trim();

        if (!content) return;

        setMessages((prev) => [
            ...prev,
            {
                id: crypto.randomUUID(),
                text: content,
                sender: 'user'
            },
        ]);

        socket.emit('send-message', content);

        setInput('');
    };

    // Logout
    const handleLogout = async () => {
        try {
            await logout();

            setIsLogged(false);
            setProfile(null);
            setMessages([]);

            // Reconnect as a guest
            socket.disconnect();
            socket.connect();

        } catch (error) {
            console.error('Logout failed:', error);
        }
    };

    if (isLoading) return <Loading />;

    const hasMessages = messages.length > 0;

    return (
        <div className="relative flex h-dvh overflow-hidden bg-[#f6f5ff] p-4 gap-4">

            {/* Background glow */}
            <div className="pointer-events-none absolute -top-32 -left-32 h-[420px] w-[420px] rounded-full bg-violet-200/60 blur-3xl" />

            <div className="pointer-events-none absolute -bottom-40 right-1/3 h-[460px] w-[460px] rounded-full bg-sky-200/60 blur-3xl" />

            <div className="pointer-events-none absolute top-1/3 right-1/4 h-[260px] w-[260px] rounded-full bg-pink-100/70 blur-3xl" />

            {/* Chat area */}
            <main className="relative flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-[32px] border border-white bg-white/70 backdrop-blur-xl p-5 shadow-[0_30px_80px_rgba(110,90,200,0.15)]">

                {/* Header */}
                <div className="flex shrink-0 items-center justify-between px-2 pb-4">
                    <div>
                        <p className="text-[24px] font-semibold tracking-[-1px] text-[#1d1a33] leading-none">
                            neo<span className="text-[#7c6af0]">.</span>
                        </p>

                        <p className="mt-1 text-[11px] text-[#8b87a8]">
                            Your personal chatbot
                        </p>
                    </div>

                    {/* Small-screen account control */}
                    <div className="ml-3 min-w-0 max-w-[58%] lg:hidden">
                        {isLogged && profile ? (
                            <div className="flex min-w-0 items-center gap-2 rounded-2xl border border-[#e8e4f5] bg-[#f3f0fd] py-1.5 pl-2 pr-1.5">
                                <div aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#8b7cf6] to-[#6d5ae6] text-xs font-semibold text-white">
                                    {profile.name.trim().charAt(0).toUpperCase() || 'U'}
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p title={profile.name} className="truncate text-xs font-semibold text-[#1d1a33]">
                                        {profile.name}
                                    </p>
                                    <p className="mt-0.5 flex items-center gap-1 whitespace-nowrap text-[10px] text-[#4d4670]">
                                        <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                                        Signed in
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    aria-label="Logout"
                                    title="Logout"
                                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#6d5ae6] transition hover:bg-white focus-visible:outline-2 focus-visible:outline-[#7c6af0]"
                                >
                                    <LogOut size={16} />
                                </button>
                            </div>
                        ) : (
                            <Link
                                to="/auth/login"
                                className="rounded-full bg-[#1d1a33] px-4 py-2 text-xs font-medium text-white"
                            >
                                Login
                            </Link>
                        )}
                    </div>
                </div>

                {/* Scrollable messages container */}
                <div
                    ref={scrollRef}
                    className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden rounded-[28px] bg-gradient-to-br from-white via-[#f0ecfd] to-[#dde8fb] px-6 py-8 md:px-12"
                >
                    <div
                        className={`mx-auto w-full max-w-3xl ${
                            hasMessages ? 'min-h-full' : 'h-full'
                        }`}
                    >

                        {!hasMessages ? (

                            /* Welcome screen */
                            <div className="flex h-full flex-col justify-end pb-4">
                                <p className="text-[10px] uppercase tracking-[3px] text-[#9b97b8] mb-5">
                                    {isLogged && profile
                                        ? `Welcome back, ${profile.name}`
                                        : 'Ask anything, anytime'}
                                </p>

                                <h1
                                    className="text-[52px] md:text-[68px] leading-[1.02] tracking-[-2px] text-[#1d1a33]"
                                    style={{
                                        fontFamily: '"Instrument Serif", Georgia, serif'
                                    }}
                                >
                                    How can I help
                                    <br />
                                    you{' '}
                                    <span className="text-[#7c6af0]">
                                        today?
                                    </span>
                                </h1>

                                <div className="mt-10 flex flex-wrap gap-3">
                                    {SUGGESTIONS.map((item) => (
                                        <button
                                            key={item.label}
                                            onClick={() => sendMessage(item.message)}
                                            className="flex items-center gap-2 rounded-full border border-white/80 bg-white/60 px-5 py-3 text-sm text-[#2b2745] transition hover:bg-white hover:shadow-sm"
                                        >
                                            <Sparkles
                                                size={14}
                                                className="text-[#7c6af0]"
                                            />

                                            {item.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                        ) : (

                            /* Chat messages */
                            <div className="space-y-5">
                                {messages.map((message) => (
                                    <div
                                        key={message.id}
                                        className={`flex min-w-0 ${
                                            message.sender === 'user'
                                                ? 'justify-end'
                                                : 'justify-start'
                                        }`}
                                    >
                                        <div
                                            className={`min-w-0 break-words px-5 py-3 text-sm leading-6 ${
                                                message.sender === 'user'
                                                    ? 'max-w-[75%] whitespace-pre-wrap rounded-3xl rounded-br-md bg-gradient-to-br from-[#8b7cf6] to-[#6d5ae6] text-white'
                                                    : 'max-w-full rounded-3xl rounded-bl-md bg-white/90 text-[#1d1a33] shadow-sm'
                                            }`}
                                        >
                                            {message.sender === 'bot' ? (
                                                <MarkdownRenderer
                                                    content={message.text}
                                                />
                                            ) : (
                                                message.text
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Fixed input area */}
                <div className="mx-auto mt-4 w-full max-w-3xl shrink-0">
                    <div className="flex items-center gap-2 rounded-full border border-white bg-white/90 py-2 pl-6 pr-2 shadow-[0_8px_30px_rgba(110,90,200,0.12)]">

                        <input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') sendMessage();
                            }}
                            placeholder="Ask Neo anything..."
                            className="min-w-0 flex-1 bg-transparent text-sm text-[#1d1a33] placeholder:text-[#a5a1c0] outline-none"
                        />

                        <button
                            onClick={() => sendMessage()}
                            disabled={!input.trim()}
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#8b7cf6] to-[#6d5ae6] text-white shadow-md transition hover:scale-105 disabled:opacity-40 disabled:hover:scale-100"
                        >
                            <ArrowUp size={18} />
                        </button>
                    </div>
                </div>
            </main>

            {/* Sidebar */}
            <Sidebar
                isLogged={isLogged}
                profile={profile}
                isConnected={isConnected}
                onLogout={handleLogout}
                onCommand={sendMessage}
                onClear={() => setMessages([])}
            />
        </div>
    );
}

export default Chatapp;