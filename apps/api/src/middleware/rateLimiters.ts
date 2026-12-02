import rateLimit from 'express-rate-limit';
import { env } from '../config/env';
import { AppError } from '../utils/AppError';

// Sirf automated API testing ke liye: DISABLE_RATE_LIMIT=true set hone par limiter skip hota hai.
// Production me ye variable set nahi hota, isliye limiter normal chalta rahta hai.
const skipInTesting = () => process.env.DISABLE_RATE_LIMIT === 'true';

// Only failed logins are counted, so normal users are not blocked
export const loginRateLimiter = rateLimit({
  windowMs: env.LOGIN_RATE_LIMIT_WINDOW_MINUTES * 60 * 1000,
  limit: env.LOGIN_RATE_LIMIT_MAX,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  skip: skipInTesting,
  handler: (_req, _res, next) => {
    next(new AppError(429, 'RATE_LIMITED', 'Too many failed login attempts. Try again later.'));
  },
});