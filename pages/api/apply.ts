import type { NextApiRequest, NextApiResponse } from 'next';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { userId, shiftId } = req.body;

    if (!userId || !shiftId) {
      return res.status(400).json({ error: 'userId and shiftId are required' });
    }

    const shift = await prisma.shift.findUnique({
      where: { id: shiftId },
    });

    if (!shift) {
      return res.status(404).json({ error: 'Shift not found' });
    }

    if (shift.status !== 'OPEN') {
      return res.status(400).json({ error: 'Shift is not open for applications' });
    }

    const existingApplication = await prisma.application.findUnique({
      where: {
        shiftId_userId: {
          shiftId,
          userId,
        },
      },
    });

    if (existingApplication) {
      return res.status(400).json({ error: 'You have already applied for this shift' });
    }

    const application = await prisma.application.create({
      data: {
        userId,
        shiftId,
        status: 'APPLIED',
      },
    });

    return res.status(201).json(application);
  } catch (error) {
    console.error('Error applying for shift:', error);
    return res.status(500).json({ error: 'Failed to apply for shift' });
  }
}
