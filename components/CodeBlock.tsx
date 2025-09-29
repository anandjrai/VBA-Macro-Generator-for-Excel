
import React, { useState } from 'react';
import ClipboardIcon from './icons/ClipboardIcon';
import CheckIcon from './icons/CheckIcon';

interface CodeBlockProps {
  code: string;
}

const CodeBlock: React.FC<CodeBlockProps> = ({ code }) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }).catch(err => {
      console.error('Failed to copy text: ', err);
    });
  };

  return (
    <div className="relative bg-gray-900 rounded-md shadow-lg">
      <button
        onClick={handleCopy}
        className="absolute top-2 right-2 p-2 bg-gray-700/50 hover:bg-gray-600/70 rounded-md transition-colors text-gray-300"
        aria-label="Copy code to clipboard"
      >
        {isCopied ? <CheckIcon className="w-5 h-5 text-emerald-400" /> : <ClipboardIcon className="w-5 h-5" />}
      </button>
      <pre className="p-4 overflow-x-auto text-sm">
        <code className="language-vba font-mono text-cyan-300">
          {code}
        </code>
      </pre>
    </div>
  );
};

export default CodeBlock;
