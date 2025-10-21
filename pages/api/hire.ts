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
    const { applicationId, shiftId } = req.body;

    if (!applicationId || !shiftId) {
      return res.status(400).json({ error: 'applicationId and shiftId are required' });
    }

    const application = await prisma.application.findUnique({
      where: { id: applicationId },
    });

    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }

    const shift = await prisma.shift.findUnique({
      where: { id: shiftId },
    });

    if (!shift) {
      return res.status(404).json({ error: 'Shift not found' });
    }

    if (shift.status === 'HIRED') {
      return res.status(400).json({ error: 'Shift has already been filled' });
    }

    await prisma.$transaction([
      prisma.application.update({
        where: { id: applicationId },
        data: { status: 'HIRED' },
      }),
      prisma.shift.update({
        where: { id: shiftId },
        data: {
          status: 'HIRED',
          hiredProviderId: application.userId,
        },
      }),
    ]);

    return res.status(200).json({ message: 'Provider hired successfully' });
  } catch (error) {
    console.error('Error hiring provider:', error);
    return res.status(500).json({ error: 'Failed to hire provider' });
  }
}
