import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { html } from "@codemirror/lang-html";

import CodeMirror from "@uiw/react-codemirror";
import { HighlightStyle, syntaxHighlighting } from "@codemirror/language";
import { EditorView } from "@codemirror/view";
import { tags as t } from "@lezer/highlight";

const darkCodeMirrorTheme = EditorView.theme(
  {
    "&": {
      backgroundColor: "#171717",
      color: "#e6edf3",
    },
    ".cm-content": {
      fontSize: "13px",
      fontFamily:
        "'SFMono-Regular', Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
    },
    "& .cm-scroller": {
      lineHeight: "1.7",
      backgroundColor: "#171717",
    },
    ".cm-selectionBackground": {
      backgroundColor: "#23863633",
    },
    "& .cm-lineNumbers": {
      fontSize: "12px",
    },
    "& .cm-gutters": {
      backgroundColor: "#171717",
      color: "#6e7681",
      borderRight: "1px solid #262626",
    },
    ".cm-activeLine": {
      backgroundColor: "#1f1f1f",
    },
    ".cm-activeLineGutter": {
      backgroundColor: "#1f1f1f",
      color: "#c9d1d9",
    },
    "& .cm-cursor": {
      borderLeftColor: "#58a6ff",
    },
  },
  { dark: true }
);

const highlightTheme = HighlightStyle.define([
  { tag: t.keyword, color: "#c792ea" },
  { tag: [t.name, t.deleted, t.character, t.propertyName], color: "#e06c75" },
  { tag: [t.function(t.variableName), t.labelName], color: "#61afef" },
  { tag: [t.number, t.integer, t.float], color: "#d19a66" },
  { tag: [t.string, t.special(t.string)], color: "#98c379" },
  { tag: [t.className, t.typeName], color: "#e5c07b" },
  { tag: [t.operator, t.operatorKeyword, t.url], color: "#56b6c2" },
  { tag: [t.comment, t.emphasis], color: "#6e7681", fontStyle: "italic" },
  { tag: t.meta, color: "#6a9fb5" },
  { tag: t.invalid, color: "#f97583" },
]);
interface MarkdownRendererProps {
  content: string;
}

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  //   const handleCopy = async (code: string) => {
  //     await navigator.clipboard.writeText(code);
  //     setCopiedCode(code);
  //     setTimeout(() => setCopiedCode(null), 2000);
  //   };

  return (
    <div className="w-full">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          code(props) {
            const { inline, className, children } =
              props as React.PropsWithChildren<{
                inline?: boolean;
                className?: string;
              }>;
            const match = /language-(\w+)/.exec(className || "");
            const language = match ? match[1] : "";
            const codeString = String(children).replace(/\n$/, "");

            if (!inline && language) {
              //   const isCopied = copiedCode === codeString;

              return (
                <div className="rounded-b-md">
                  {/* <div className="bg-neutral-600 text-white px-4 py-1 rounded-md rounded-rb-none rounded-b text-sm font-sans w-full flex items-center justify-between uppercase ">
                    {language}
                    <CopyButton text={codeString} />
                  </div> */}
                  <CodeMirror
                    className="rounded-b-md"
                    value={codeString}
                    lang="json"
                    extensions={[
                      html(),
                      EditorView.lineWrapping,
                      darkCodeMirrorTheme,
                      syntaxHighlighting(highlightTheme),
                    ]}
                    theme={"none"}
                    style={{
                      width: "100%",
                      height: "100%",
                    }}
                    basicSetup={{
                      lineNumbers: true,
                      foldGutter: false,
                      highlightActiveLine: true,
                    }}
                  />
                </div>
              );
            }

            return (
              <code
                className="bg-gray-800 text-white px-1.5 rounded text-sm font-mono"
                {...props}
              >
                {children}
              </code>
            );
          },
          p({ children }) {
            return <p className="text-white text-sm font-sohne leading-6 wrap-break-word mb-4  w-full">{children}</p>;
          },
          h1({ children }) {
            return (
              <h1 className="text-2xl font-bold mb-4 text-white w-full">
                {children}
              </h1>
            );
          },
          h2({ children }) {
            return (
              <h2 className="text-xl font-bold mb-3 text-white w-full">
                {children}
              </h2>
            );
          },
          h3({ children }) {
            return (
              <h3 className="text-lg font-semibold mb-2 text-white w-full">
                {children}
              </h3>
            );
          },
          ul({ children }) {
            return (
              <ul className="text-white list-disc list-outside mb-4 space-y-1 pl-6">
                {children}
              </ul>
            );
          },
          ol({ children }) {
            return (
              <ol className="text-white list-decimal list-outside mb-4 space-y-1 pl-6">
                {children}
              </ol>
            );
          },
          li({ children }) {
            return <li className="text-white mb-1 leading-relaxed">{children}</li>;
          },
          a({ children, href }) {
            return (
              <a
                href={href}
                className="text-[#66B4CC] hover:text-[#8fd1e6] underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                {children}
              </a>
            );
          },
          blockquote({ children }) {
            return (
              <blockquote className="border-l-4 border-[#5D5D5D] pl-4 italic text-white my-4">
                {children}
              </blockquote>
            );
          },
          img({ src, alt }) {
            return <img src={src} alt={alt} className="w-full h-auto" />;
          },
          table: ({ children }) => (
            <div className="w-full overflow-x-auto my-4">
              <table className="min-w-full border border-[#3A3A3A] border-collapse text-sm">
                {children}
              </table>
            </div>
          ),

          thead: ({ children }) => (
            <thead className="bg-[#1F1F1F] text-[#EAEAEA]">
              {children}
            </thead>
          ),

          tbody: ({ children }) => (
            <tbody className="bg-[#171717]">{children}</tbody>
          ),

          tr: ({ children }) => (
            <tr className="border-b border-[#2A2A2A]">
              {children}
            </tr>
          ),

          th: ({ children }) => (
            <th className="px-4 py-2 text-left font-semibold border border-[#2A2A2A]">
              {children}
            </th>
          ),

          td: ({ children }) => (
            <td className="px-4 py-2 border border-[#2A2A2A] text-[#CECECE]">
              {children}
            </td>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
