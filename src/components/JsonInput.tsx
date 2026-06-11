import { useCallback } from 'react';
import { sampleData } from '../lib/sampleData';

interface JsonInputProps {
  value: string;
  onChange: (value: string) => void;
  error: string | null;
}

export function JsonInput({ value, onChange, error }: JsonInputProps) {
  const handleLoadSample = useCallback(() => {
    onChange(sampleData);
  }, [onChange]);

  const handleClear = useCallback(() => {
    onChange('');
  }, [onChange]);

  return (
    <div className="glass-card p-4 sm:p-6 animate-fade-in h-full flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-medium text-dark-600 dark:text-dark-300">
          JSON 输入
        </h2>
        <div className="flex items-center gap-2">
          {error && (
            <span className="text-xs text-red-500">{error}</span>
          )}
          <button onClick={handleLoadSample}
            className="px-2 py-1 text-xs rounded bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-300 hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors">
            示例
          </button>
          {value && (
            <button onClick={handleClear}
              className="px-2 py-1 text-xs rounded bg-dark-100 dark:bg-dark-800 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors">
              清空
            </button>
          )}
        </div>
      </div>

      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="在此粘贴或输入 JSON 数组..."
        className={`flex-1 min-h-[300px] w-full p-4 rounded-lg bg-dark-50 dark:bg-dark-900 border ${
          error
            ? 'border-red-300 dark:border-red-700'
            : 'border-dark-200 dark:border-dark-700 focus:border-primary-500 dark:focus:border-primary-400'
        } focus:ring-2 focus:ring-primary-500/20 outline-none resize-y font-mono text-sm leading-relaxed text-dark-800 dark:text-dark-200 placeholder-dark-400 dark:placeholder-dark-600 transition-all`}
        spellCheck={false}
      />
    </div>
  );
}