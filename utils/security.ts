
/**
 * Security Utilities per Asiacar Service srls
 * Seguendo le best practice OWASP per la sicurezza client-side.
 */

export const sanitizeInput = (input: string): string => {
  if (!input) return '';
  // Rimuove tag HTML per prevenire XSS di base
  let sanitized = input.replace(/<[^>]*>?/gm, '');
  // Trim spazi bianchi eccessivi
  return sanitized.trim();
};

export const validateEmail = (email: string): boolean => {
  const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return re.test(email);
};

export const validatePhone = (phone: string): boolean => {
  // Accetta formati internazionali e nazionali (min 8 cifre)
  const re = /^\+?[0-9\s-]{8,20}$/;
  return re.test(phone.trim());
};

/**
 * Rate Limiter Client-Side
 * Previene spamming dei form e abuso delle API AI.
 */
export const checkRateLimit = (key: string, limit: number, windowMs: number): { allowed: boolean; remaining: number } => {
  const now = Date.now();
  const storageKey = `rate_limit_${key}`;
  const data = JSON.parse(localStorage.getItem(storageKey) || '{"count": 0, "reset": 0}');

  if (now > data.reset) {
    const newData = { count: 1, reset: now + windowMs };
    localStorage.setItem(storageKey, JSON.stringify(newData));
    return { allowed: true, remaining: limit - 1 };
  }

  if (data.count < limit) {
    data.count += 1;
    localStorage.setItem(storageKey, JSON.stringify(data));
    return { allowed: true, remaining: limit - data.count };
  }

  return { allowed: false, remaining: 0 };
};
