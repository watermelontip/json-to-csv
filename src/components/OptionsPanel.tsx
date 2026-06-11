import type { ConvertOptions } from '../lib/converter';

interface OptionsPanelProps {
  options: ConvertOptions;
  onChange: (options: ConvertOptions) => void;
}

export function OptionsPanel({ options, onChange }: OptionsPanelProps) {
  const updateOption = <K extends keyof ConvertOptions>(key: K, value: ConvertOptions[K]) => {
    onChange({ ...options, [key]: value });
  };

  return (
    <div className="glass-card p-4 sm:p-6 animate-fade-in">
      <h2 className="text-sm font-medium text-dark-600 dark:text-dark-300 mb-4">
        转换选项
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {/* Delimiter */}
        <div>
          <label className="block text-xs text-dark-500 dark:text-dark-400 mb-1">
            分隔符
          </label>
          <select
            value={options.delimiter}
            onChange={(e) => updateOption('delimiter', e.target.value)}
            className="w-full px-3 py-1.5 rounded-lg bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 focus:border-primary-500 dark:focus:border-primary-400 outline-none text-sm text-dark-800 dark:text-dark-200 transition-all"
          >
            <option value=",">逗号 (,)</option>
            <option value=";">分号 (;)</option>
            <option value="\t">制表符 (Tab)</option>
            <option value="|">竖线 (|)</option>
          </select>
        </div>

        {/* Quote */}
        <div>
          <label className="block text-xs text-dark-500 dark:text-dark-400 mb-1">
            引号
          </label>
          <select
            value={options.quote}
            onChange={(e) => updateOption('quote', e.target.value)}
            className="w-full px-3 py-1.5 rounded-lg bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 focus:border-primary-500 dark:focus:border-primary-400 outline-none text-sm text-dark-800 dark:text-dark-200 transition-all"
          >
            <option value='"'>双引号 (")</option>
            <option value="'">单引号 (')</option>
            <option value="">无引号</option>
          </select>
        </div>

        {/* Include header */}
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="header"
            checked={options.includeHeader}
            onChange={(e) => updateOption('includeHeader', e.target.checked)}
            className="w-4 h-4 rounded border-dark-300 dark:border-dark-600 text-primary-500 focus:ring-primary-500/20"
          />
          <label htmlFor="header" className="text-xs text-dark-500 dark:text-dark-400">
            包含标题行
          </label>
        </div>

        {/* Flatten nested */}
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="flatten"
            checked={options.flattenNested}
            onChange={(e) => updateOption('flattenNested', e.target.checked)}
            className="w-4 h-4 rounded border-dark-300 dark:border-dark-600 text-primary-500 focus:ring-primary-500/20"
          />
          <label htmlFor="flatten" className="text-xs text-dark-500 dark:text-dark-400">
            展平嵌套对象
          </label>
        </div>
      </div>
    </div>
  );
}