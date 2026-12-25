export const EMAIL_REGEXP = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
export const YEAR_REGEXP = /^\d{4}$/
export const DIGITS_ONLY_REGEXP = /[^0-9]/g
export const LINK_FROM_TEXT_REGEXP = /<a\b[^>]*?\bhref\s*=\s*["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi

export const SEARCH_STRING_MASKED_REGEXP = /[\\%_]/g
