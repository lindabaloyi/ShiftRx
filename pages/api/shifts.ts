import type { NextApiRequest, NextApiResponse } from 'next';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { userId } = req.query;

    const shifts = await prisma.shift.findMany({
      include: {
        applications: {
          where: userId ? { userId: userId as string } : undefined,
        },
      },
      orderBy: {
        startsAt: 'asc',
      },
    });

    const shiftsWithApplicationStatus = shifts.map((shift) => ({
      ...shift,
      userApplication: shift.applications[0] || null,
      hasUserApplied: shift.applications.length > 0,
    }));

    return res.status(200).json(shiftsWithApplicationStatus);
  } catch (error) {
    console.error('Error fetching shifts:', error);
    return res.status(500).json({ error: 'Failed to fetch shifts' });
  }
}
