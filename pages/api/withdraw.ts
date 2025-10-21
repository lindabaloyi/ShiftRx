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

    const application = await prisma.application.findUnique({
      where: {
        shiftId_userId: {
          shiftId,
          userId,
        },
      },
    });

    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }

    if (application.status !== 'APPLIED') {
      return res.status(400).json({ error: 'Cannot withdraw this application' });
    }

    const updatedApplication = await prisma.application.update({
      where: {
        shiftId_userId: {
          shiftId,
          userId,
        },
      },
      data: {
        status: 'WITHDRAWN',
      },
    });

    return res.status(200).json(updatedApplication);
  } catch (error) {
    console.error('Error withdrawing application:', error);
    return res.status(500).json({ error: 'Failed to withdraw application' });
  }
}
