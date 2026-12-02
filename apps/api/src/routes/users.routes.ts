import { Router } from 'express';
import { z } from 'zod';
import { requireAuth } from '../middleware/requireAuth';
import { requireRole } from '../middleware/requireRole';
import { asyncHandler } from '../utils/asyncHandler';
import { prisma } from '../repositories/prisma';
import { AppError } from '../utils/AppError';

const router = Router();

const publicUser = {
  id: true, name: true, email: true, role: true, createdAt: true,
  // never select passwordHash
} as const;

// GET /users  (admin only)
router.get(
  '/',
  requireAuth,
  requireRole('admin'), // match your role enum/casing
  asyncHandler(async (_req, res) => {
    const users = await prisma.user.findMany({ select: publicUser });
    res.json({ data: users, error: null, meta: { total: users.length } });
  })
);

// GET /users/:id  (admin only)
router.get(
  '/:id',
  requireAuth,
  requireRole('admin'),
  asyncHandler(async (req, res) => {
    const id = req.params.id;
    if (typeof id !== 'string') {
      throw AppError.badRequest('User id is required');
    }

    const user = await prisma.user.findUnique({
      where: { id },
      select: publicUser,
    });
    if (!user) {
      throw AppError.notFound('User not found');
    }
    res.json({ data: user, error: null, meta: {} });
  })
);
const updateUserSchema = z
  .object({
    name: z.string().trim().min(1, 'Name is required').max(100),
  })
  .strict(); // role, email, password jaisi extra fields reject ho jayengi

// PATCH /users/:id  (khud ka profile ya admin)
router.patch(
  '/:id',
  requireAuth,
  asyncHandler(async (req, res) => {
    const id = req.params.id;
    if (typeof id !== 'string') {
      throw AppError.badRequest('User id is required');
    }

    const currentUser = (req as any).user; // requireAuth jo set karta hai, uske hisaab se adjust karo
    const isAdmin = currentUser?.role === 'ADMIN';
    const isSelf = currentUser?.id === id;

    if (!isAdmin && !isSelf) {
      res.status(403).json({
        data: null,
        error: { code: 'FORBIDDEN', message: 'You can only update your own profile' },
        meta: {},
      });
      return;
    }

    const parsed = updateUserSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        data: null,
        error: { code: 'VALIDATION_ERROR', message: parsed.error.issues[0].message },
        meta: {},
      });
      return;
    }

    const existing = await prisma.user.findUnique({ where: { id } });
    if (!existing) {
      res.status(404).json({
        data: null,
        error: { code: 'NOT_FOUND', message: 'User not found' },
        meta: {},
      });
      return;
    }

    const updated = await prisma.user.update({
      where: { id },
      data: { name: parsed.data.name },
      select: publicUser,
    });

    res.json({ data: updated, error: null, meta: {} });
  })
);

export default router;