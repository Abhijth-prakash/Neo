const Loading = () => (
    <div role="status" aria-busy="true" aria-label="Loading Neo"
        className="flex h-dvh gap-4 overflow-hidden bg-[#f6f5ff] p-4">
        <main aria-hidden="true" className="flex min-w-0 flex-1 flex-col rounded-[32px] border border-white bg-white/70 p-5 shadow-[0_30px_80px_rgba(110,90,200,0.15)] motion-safe:animate-pulse">
            <div className="mb-4 flex items-center justify-between px-2">
                <div className="space-y-2">
                    <div className="h-6 w-16 rounded-lg bg-violet-200"/>
                    <div className="h-3 w-32 rounded bg-violet-100"/>
                </div>
                <div className="h-8 w-20 rounded-full bg-violet-100 lg:hidden"/>
            </div>
            <div className="flex min-h-0 flex-1 flex-col justify-end rounded-[28px] bg-gradient-to-br from-white via-[#f0ecfd] to-[#dde8fb] px-6 py-8 md:px-12">
                <div className="mx-auto w-full max-w-3xl space-y-4">
                    <div className="h-3 w-36 rounded bg-violet-200/70"/>
                    <div className="h-12 w-4/5 rounded-xl bg-white/80 md:h-16"/>
                    <div className="h-12 w-3/5 rounded-xl bg-white/80 md:h-16"/>
                    <div className="flex flex-wrap gap-3 pt-4">
                        {[0, 1, 2, 3].map((item) => <div key={item} className="h-11 w-28 rounded-full bg-white/80"/>)}
                    </div>
                </div>
            </div>
            <div className="mx-auto mt-4 flex w-full max-w-3xl items-center justify-between rounded-full bg-white/90 p-2 pl-6">
                <div className="h-3 w-36 rounded bg-violet-100"/>
                <div className="h-11 w-11 rounded-full bg-violet-200"/>
            </div>
        </main>
        <aside aria-hidden="true" className="hidden w-[320px] shrink-0 flex-col gap-6 rounded-[32px] border border-white bg-white/70 p-6 motion-safe:animate-pulse lg:flex">
            <div className="h-3 w-16 rounded bg-violet-100"/>
            <div className="space-y-4 rounded-3xl bg-[#f3f0fd] p-4">
                <div className="flex items-center gap-3">
                    <div className="h-11 w-11 rounded-full bg-violet-200"/>
                    <div className="flex-1 space-y-2">
                        <div className="h-4 w-3/4 rounded bg-violet-200"/>
                        <div className="h-3 w-full rounded bg-violet-100"/>
                    </div>
                </div>
                <div className="h-10 rounded-full bg-white"/>
            </div>
            <div className="h-3 w-20 rounded bg-violet-100"/>
            <div className="h-4 w-36 rounded bg-violet-200"/>
            <div className="h-3 w-24 rounded bg-violet-100"/>
            {[0, 1, 2].map((item) => <div key={item} className="h-11 rounded-2xl bg-violet-100/70"/>)}
            <div className="mt-auto h-11 rounded-full bg-violet-100"/>
        </aside>
        <span className="sr-only">Loading your profile and conversation...</span>
    </div>
);

export default Loading;
