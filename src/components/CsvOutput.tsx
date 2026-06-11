import { useState, useCallback } from 'react';

interface CsvOutputProps {
  csv: string;
}

export function CsvOutput({ csv }: CsvOutputProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(csv);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
      const textarea = document.createElement('textarea');
      textarea.value = csv;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [csv]);

  const handleDownload = useCallback(() => {
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'data.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [csv]);

  return (
    <div className="glass-card p-4 sm:p-6 animate-fade-in h-full flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-medium text-dark-600 dark:text-dark-300">
          CSV 输出
        </h2>
        <div className="flex items-center gap-2">
          {csv && (
            <>
              <span className="text-xs text-dark-400 dark:text-dark-500">
                {csv.split('\n').length} 行
              </span>
              <button
                onClick={handleDownload}
                className="px-3 py-1.5 text-xs rounded-lg bg-accent-500 hover:bg-accent-600 text-white transition-all"
              >
                下载 CSV
              </button>
              <button
                onClick={handleCopy}
                className={`px-3 py-1.5 text-xs rounded-lg transition-all ${
                  copied
                    ? 'bg-green-500 text-white'
                    : 'bg-primary-500 hover:bg-primary-600 text-white'
                }`}
              >
                {copied ? '✓ 已复制' : '复制'}
              </button>
            </>
          )}
        </div>
      </div>

      <div className="flex-1 min-h-[300px] rounded-lg bg-dark-900 dark:bg-dark-950 border border-dark-700 dark:border-dark-800 overflow-auto">
        {csv ? (
          <pre className="p-4 text-sm font-mono text-dark-200 whitespace-pre">
            {csv}
          </pre>
        ) : (
          <div className="flex items-center justify-center h-full text-dark-500 dark:text-dark-600">
            <p className="text-sm">在左侧输入 JSON 后查看 CSV 输出</p>
          </div>
        )}
      </div>
    </div>
  );
}