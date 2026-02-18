// lib/rateLimiter.js
import LRU from "lru-cache";

/**
 * Simple in-memory rate limiter (for Vercel/Node)
 * Use Redis for production scaling
 */

const rateLimit = (options) => {
  const tokenCache = new LRU({
    max: options.max || 500,
    ttl: options.ttl || 60 * 1000, // 1 minute
  });

  return {
    check: (ip) => {
      const tokenCount = tokenCache.get(ip) || 0;

      if (tokenCount >= options.limit) {
        return false;
      }

      tokenCache.set(ip, tokenCount + 1);
      return true;
    },
  };
};

export const limiter = rateLimit({
  ttl: 60 * 1000,
  limit: 10, // 10 requests per minute
});
