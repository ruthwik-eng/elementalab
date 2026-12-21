import React, { useState, useCallback, useRef, useEffect, memo } from 'react';
import { useGamification } from '../contexts/GamificationContext';
import { ElementData } from '../types';
import { searchElementInfo, generateMnemonicImage } from '../services/geminiService';
import { XP_VALUES } from '../services/gamificationService';

interface Props {
  element: ElementData;
}

type SearchResult = Awaited<ReturnType<typeof searchElementInfo>>;

/**
 * AIInput Component - Memoized to prevent re-renders when results update.
 * Uses local state for typing to ensure zero lag.
 */
const AIInput = memo(({ onSearch, placeholder, disabled }: {
  onSearch: (query: string) => void,
  placeholder: string,
  disabled: boolean
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  // Maintain focus stability
  useEffect(() => {
    if (!disabled) {
      inputRef.current?.focus();
    }
  }, [disabled]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && query.trim()) {
      onSearch(query);
      setQuery('');
    }
  };

  const handleSend = () => {
    if (query.trim()) {
      onSearch(query);
      setQuery('');
    }
  };

  return (
    <div className="flex space-x-2">
      <input
        ref={inputRef}
        type="text"
        value={query}
        onChange={(e) => {
          e.stopPropagation();
          setQuery(e.target.value);
        }}
        placeholder={placeholder}
        disabled={disabled}
        className="flex-1 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded px-3 py-2 text-sm text-gray-900 dark:text-white focus:border-blue-500 focus:outline-none transition-all disabled:opacity-50"
        onKeyDown={(e) => {
          e.stopPropagation(); // Stop event from reaching global ArrowKey listeners
          handleKeyDown(e);
        }}
      />
      <button
        onClick={(e) => {
          e.stopPropagation();
          handleSend();
        }}
        disabled={disabled || !query.trim()}
        className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-4 py-2 rounded text-sm font-semibold transition-colors"
      >
        Ask
      </button>
    </div>
  );
});

AIInput.displayName = 'AIInput';

import ReactMarkdown from 'react-markdown';

/**
 * AIResults Component - Displays the AI response and sources.
 */
const AIResults = ({ result, loading }: { result: SearchResult | null; loading: boolean }) => {
  if (loading) {
    return (
      <div className="flex items-center justify-center p-8 animate-pulse text-gray-500 dark:text-gray-400">
        <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        Gemini is thinking...
      </div>
    );
  }

  if (!result) return null;

  if ('error' in result) {
    return <p role="alert" className="text-sm text-red-700 dark:text-red-400">{result.error}</p>;
  }

  return (
    <div className="bg-white dark:bg-gray-900 p-3 rounded text-sm text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 shadow-sm animate-in fade-in slide-in-from-bottom-2">
      <div className="prose prose-sm dark:prose-invert max-w-none 
                    prose-p:leading-relaxed prose-p:mb-2 
                    prose-strong:font-bold prose-strong:text-gray-900 dark:prose-strong:text-white
                    prose-ul:list-disc prose-ul:pl-4 prose-ul:mb-2
                    prose-li:mb-1">
        <ReactMarkdown>{result.text}</ReactMarkdown>
      </div>
      {searchResultGrounding(result.sources)}
    </div>
  );
};

// Helper for rendering sources
const searchResultGrounding = (sources: { uri: string; title: string }[]) => {
  if (!sources || sources.length === 0) return null;
  return (
    <div className="text-xs text-gray-500 mt-2">
      <span className="font-bold">Sources:</span>
      <ul className="list-disc pl-4 mt-1">
        {sources.map((src, i) => (
          <li key={i}>
            <a href={src.uri} target="_blank" rel="noreferrer" className="text-blue-500 hover:underline">
              {src.title || src.uri}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

const GeminiPanel: React.FC<Props> = ({ element }) => {
  const [activeTab, setActiveTab] = useState<'search' | 'image'>('search');
  const [searchResult, setSearchResult] = useState<SearchResult | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const { addUserXP } = useGamification();

  // useCallback for stable reference (Goal 5)
  const handleSearch = useCallback(async (query: string) => {
    setLoading(true);
    try {
      const result = await searchElementInfo(element.name, query);
      setSearchResult(result);
      if ('text' in result) addUserXP(XP_VALUES.ASK_AI_USE);
    } catch (e) {
      console.error("Gemini Search Error:", e);
    } finally {
      setLoading(false);
    }
  }, [element.name, addUserXP]);

  const handleGenerateImage = async () => {
    const win = window as any;
    if (win.aistudio) {
      try {
        const hasKey = await win.aistudio.hasSelectedApiKey();
        if (!hasKey) await win.aistudio.openSelectKey();
      } catch (e) {
        console.error("Error selecting API key:", e);
      }
    }

    setLoading(true);
    const img = await generateMnemonicImage(
      element.symbol,
      element.mnemonic || `Concept of ${element.name}`
    );

    setGeneratedImage(img);
    setLoading(false);
  };

  return (
    <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 transition-all shadow-sm">
      <div className="flex space-x-4 mb-4 border-b border-gray-200 dark:border-gray-700 pb-2">
        <button
          onClick={() => setActiveTab('search')}
          className={`pb-1 transition-colors ${activeTab === 'search' ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400 font-bold' : 'text-gray-500 dark:text-gray-400 font-medium'}`}
        >
          Ask AI
        </button>
        <button
          onClick={() => setActiveTab('image')}
          className={`pb-1 transition-colors ${activeTab === 'image' ? 'text-purple-600 dark:text-purple-400 border-b-2 border-purple-600 dark:border-purple-400 font-bold' : 'text-gray-500 dark:text-gray-400 font-medium'}`}
        >
          Visual Mnemonic
        </button>
      </div>

      {activeTab === 'search' && (
        <div className="space-y-4">
          {/* Input remains mounted regardless of loading state to preserve focus (Goal 6) */}
          <AIInput
            onSearch={handleSearch}
            placeholder={`Ask about ${element.name}...`}
            disabled={loading}
          />
          <AIResults result={searchResult} loading={loading} />
        </div>
      )}

      {activeTab === 'image' && (
        <div className="text-center">
          {!generatedImage ? (
            <div className="flex flex-col items-center">
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                Generate a custom visual mnemonic for {element.name} using Gemini.
                <br />
                <span className="text-xs text-purple-600 dark:text-purple-400 font-bold bg-purple-50 dark:bg-purple-900/30 px-2 py-1 rounded-md mt-2 inline-block">
                  Coming soon!
                </span>
              </p>
              <button
                disabled
                className="bg-gray-300 dark:bg-gray-700 text-white px-6 py-2 rounded-lg font-semibold cursor-not-allowed opacity-50"
              >
                Generate
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center animate-in zoom-in-95 duration-300">
              <img src={generatedImage} alt={`Mnemonic for ${element.name}`} className="max-w-full h-auto rounded-lg shadow-xl border border-gray-200 dark:border-gray-600" />
              <button onClick={() => setGeneratedImage(null)} className="mt-4 text-sm text-gray-500 hover:text-red-500 transition-colors">Reset Image</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default GeminiPanel;
