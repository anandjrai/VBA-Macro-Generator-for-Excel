
import React, { useState, useCallback } from 'react';
import { generateVbaMacro } from './services/geminiService';
import CodeBlock from './components/CodeBlock';
import Loader from './components/Loader';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('write a macro code to extract the source file of an excel and embed in the excel and send outlook mail to anand.rai@hfcl.com');
  const [generatedCode, setGeneratedCode] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!prompt.trim()) {
      setError('Please enter a description for the macro.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setGeneratedCode('');

    try {
      const code = await generateVbaMacro(prompt);
      setGeneratedCode(code);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [prompt]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-500">
            VBA Macro Generator
          </h1>
          <p className="mt-2 text-gray-400">
            Describe your Excel task in plain English and get ready-to-use VBA code.
          </p>
        </header>

        <main className="bg-gray-800/50 rounded-xl shadow-2xl p-6 backdrop-blur-sm border border-gray-700">
          <div className="flex flex-col gap-6">
            <div>
              <label htmlFor="prompt" className="block text-lg font-medium text-gray-300 mb-2">
                Macro Description
              </label>
              <textarea
                id="prompt"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., Loop through all sheets and color cell A1 red"
                className="w-full h-32 p-3 bg-gray-900 border border-gray-600 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-shadow duration-200 resize-none"
                disabled={isLoading}
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={isLoading}
              className="w-full flex items-center justify-center bg-gradient-to-r from-emerald-500 to-cyan-600 hover:from-emerald-600 hover:to-cyan-700 text-white font-bold py-3 px-4 rounded-md transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isLoading ? (
                <>
                  <Loader />
                  <span className="ml-2">Generating...</span>
                </>
              ) : (
                'Generate Macro'
              )}
            </button>
          </div>

          {error && (
            <div className="mt-6 p-4 bg-red-900/50 border border-red-700 text-red-300 rounded-md">
              <p className="font-semibold">Error</p>
              <p>{error}</p>
            </div>
          )}

          {generatedCode && (
            <div className="mt-6">
              <h2 className="text-xl font-semibold mb-2 text-gray-300">Generated VBA Code</h2>
              <CodeBlock code={generatedCode} />
            </div>
          )}
        </main>
        
        <footer className="text-center mt-8 text-gray-500 text-sm">
            <p>Powered by Gemini API. Generated code may require review.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
