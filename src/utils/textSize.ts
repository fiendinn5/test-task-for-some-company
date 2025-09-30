export interface TextSizeResult {
  bytes: number
  kilobytes: number
  megabytes: number
  formatted: string
}

export interface TextSizeOptions {
  encoding?: 'utf-8' | 'utf-16' | 'ascii'
  precision?: number
}

/**
 * Вычисляет размер текста в байтах с учётом кодировки
 */
function calculateTextSizeInBytes(text: string, encoding: 'utf-8' | 'utf-16' | 'ascii' = 'utf-8'): number {
  switch (encoding) {
    case 'utf-8':
      // Для UTF-8 используем TextEncoder
      return new TextEncoder().encode(text).length
    
    case 'utf-16':
      // Для UTF-16 каждый символ занимает 2 байта
      return text.length * 2
    
    case 'ascii':
      // Для ASCII каждый символ занимает 1 байт (только для символов 0-127)
      return text.split('').reduce((acc, char) => {
        const charCode = char.charCodeAt(0)
        return acc + (charCode <= 127 ? 1 : 3) // Не-ASCII символы кодируются как 3 байта в UTF-8
      }, 0)
    
    default:
      return new TextEncoder().encode(text).length
  }
}

/**
 * Форматирует размер в удобочитаемый вид
 */
function formatSize(bytes: number, precision: number = 2): string {
  if (bytes === 0) return '0 байт'
  
  const units = ['байт', 'КБ', 'МБ', 'ГБ']
  const threshold = 1024
  
  if (bytes < threshold) {
    return `${bytes} ${units[0]}`
  }
  
  let unitIndex = 0
  let size = bytes
  
  while (size >= threshold && unitIndex < units.length - 1) {
    size /= threshold
    unitIndex++
  }
  
  return `${size.toFixed(precision)} ${units[unitIndex]}`
}

/**
 * Подсчитывает размер текста в различных единицах измерения
 * @param text - текст для анализа
 * @param options - опции подсчёта
 * @returns объект с размерами в байтах, килобайтах, мегабайтах и отформатированной строкой
 */
export function calculateTextSize(text: string, options: TextSizeOptions = {}): TextSizeResult {
  const { encoding = 'utf-8', precision = 2 } = options
  
  if (!text || typeof text !== 'string') {
    return {
      bytes: 0,
      kilobytes: 0,
      megabytes: 0,
      formatted: '0 байт'
    }
  }
  
  const bytes = calculateTextSizeInBytes(text, encoding)
  const kilobytes = bytes / 1024
  const megabytes = kilobytes / 1024
  const formatted = formatSize(bytes, precision)
  
  return {
    bytes,
    kilobytes: Number(kilobytes.toFixed(precision)),
    megabytes: Number(megabytes.toFixed(precision)),
    formatted
  }
}

/**
 * Быстрая функция для получения только отформатированного размера
 */
export function getFormattedTextSize(text: string, options: TextSizeOptions = {}): string {
  return calculateTextSize(text, options).formatted
}

/**
 * Сравнивает размеры двух текстов
 */
export function compareTextSizes(text1: string, text2: string, options: TextSizeOptions = {}): {
  text1Size: TextSizeResult
  text2Size: TextSizeResult
  difference: number
  differenceFormatted: string
} {
  const text1Size = calculateTextSize(text1, options)
  const text2Size = calculateTextSize(text2, options)
  const difference = Math.abs(text1Size.bytes - text2Size.bytes)
  
  return {
    text1Size,
    text2Size,
    difference,
    differenceFormatted: formatSize(difference, options.precision)
  }
}
