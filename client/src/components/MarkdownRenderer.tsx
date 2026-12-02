import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface MarkdownRendererProps {
    content: string;
}

const MarkdownRenderer = ({ content }: MarkdownRendererProps) => {
    return (
        <div className="space-y-3 break-words text-sm leading-7">
            <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                    h1: ({ children }) => (
                        <h1 className="mt-4 mb-3 text-2xl font-bold">
                            {children}
                        </h1>
                    ),

                    h2: ({ children }) => (
                        <h2 className="mt-4 mb-2 text-xl font-semibold">
                            {children}
                        </h2>
                    ),

                    h3: ({ children }) => (
                        <h3 className="mt-3 mb-2 text-lg font-semibold">
                            {children}
                        </h3>
                    ),

                    p: ({ children }) => (
                        <p className="mb-3 last:mb-0">
                            {children}
                        </p>
                    ),

                    strong: ({ children }) => (
                        <strong className="font-semibold">
                            {children}
                        </strong>
                    ),

                    ul: ({ children }) => (
                        <ul className="list-disc space-y-1 pl-6">
                            {children}
                        </ul>
                    ),

                    ol: ({ children }) => (
                        <ol className="list-decimal space-y-1 pl-6">
                            {children}
                        </ol>
                    ),

                    blockquote: ({ children }) => (
                        <blockquote className="border-l-4 border-violet-400 pl-4 italic text-gray-600">
                            {children}
                        </blockquote>
                    ),

                    pre: ({ children }) => (
                        <pre className="my-3 overflow-x-auto rounded-xl bg-[#1d1a33] p-4 text-sm text-white">
                            {children}
                        </pre>
                    ),

                    code: ({ className, children }) => (
                        <code
                            className={`${className || ''} rounded bg-violet-100 px-1.5 py-0.5 font-mono text-[13px] text-violet-700 [.language-python&]:bg-transparent [.language-python&]:text-white [pre_&]:bg-transparent [pre_&]:p-0 [pre_&]:text-inherit`}
                        >
                            {children}
                        </code>
                    ),

                    table: ({ children }) => (
                        <div className="my-4 w-full overflow-x-auto rounded-xl border border-violet-100">
                            <table className="w-full border-collapse text-left text-sm">
                                {children}
                            </table>
                        </div>
                    ),

                    th: ({ children }) => (
                        <th className="border-b border-violet-200 bg-violet-50 px-4 py-3 font-semibold">
                            {children}
                        </th>
                    ),

                    td: ({ children }) => (
                        <td className="border-b border-violet-100 px-4 py-3 align-top">
                            {children}
                        </td>
                    ),

                    a: ({ href, children }) => (
                        <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-violet-600 underline"
                        >
                            {children}
                        </a>
                    ),

                    hr: () => (
                        <hr className="my-4 border-violet-100" />
                    )
                }}
            >
                {content}
            </ReactMarkdown>
        </div>
    );
};

export default MarkdownRenderer;