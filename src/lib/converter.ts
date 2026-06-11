export interface ConvertOptions {
  delimiter: string;
  quote: string;
  includeHeader: boolean;
  flattenNested: boolean;
}

export const defaultOptions: ConvertOptions = {
  delimiter: ',',
  quote: '"',
  includeHeader: true,
  flattenNested: true,
};

export function jsonToCsv(json: string, options: ConvertOptions = defaultOptions): string {
  try {
    const data = JSON.parse(json);

    if (!Array.isArray(data)) {
      if (typeof data === 'object' && data !== null) {
        return convertArray([data], options);
      }
      throw new Error('输入必须是 JSON 数组或对象');
    }

    if (data.length === 0) {
      return '';
    }

    return convertArray(data, options);
  } catch (e) {
    throw new Error(e instanceof Error ? e.message : '无效的 JSON');
  }
}

function convertArray(data: any[], options: ConvertOptions): string {
  const { delimiter, quote, includeHeader, flattenNested } = options;

  // Flatten nested objects if needed
  const flatData = flattenNested ? data.map(item => flattenObject(item)) : data;

  // Get all unique keys
  const keys = getAllKeys(flatData);

  const lines: string[] = [];

  // Header
  if (includeHeader) {
    lines.push(keys.map(key => escapeField(key, quote, delimiter)).join(delimiter));
  }

  // Data rows
  for (const item of flatData) {
    const row = keys.map(key => {
      const value = getNestedValue(item, key);
      const strValue = value === null || value === undefined ? '' : String(value);
      return escapeField(strValue, quote, delimiter);
    });
    lines.push(row.join(delimiter));
  }

  return lines.join('\n');
}

function flattenObject(obj: any, prefix: string = ''): any {
  const result: any = {};

  for (const [key, value] of Object.entries(obj)) {
    const newKey = prefix ? `${prefix}.${key}` : key;

    if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
      Object.assign(result, flattenObject(value, newKey));
    } else if (Array.isArray(value)) {
      result[newKey] = JSON.stringify(value);
    } else {
      result[newKey] = value;
    }
  }

  return result;
}

function getAllKeys(data: any[]): string[] {
  const keySet = new Set<string>();

  for (const item of data) {
    const flat = flattenObject(item);
    for (const key of Object.keys(flat)) {
      keySet.add(key);
    }
  }

  return Array.from(keySet);
}

function getNestedValue(obj: any, path: string): any {
  return path.split('.').reduce((current, key) => {
    return current && current[key] !== undefined ? current[key] : null;
  }, obj);
}

function escapeField(value: string, quote: string, delimiter: string): string {
  if (value.includes(delimiter) || value.includes(quote) || value.includes('\n')) {
    return quote + value.replace(new RegExp(quote, 'g'), quote + quote) + quote;
  }
  return value;
}