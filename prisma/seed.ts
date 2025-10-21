import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  await prisma.user.createMany({
    data: [
      {
        name: 'Alice Johnson',
        email: 'alice@example.com',
      },
      {
        name: 'Bob Williams',
        email: 'bob@example.com',
      },
      {
        name: 'Clara Davis',
        email: 'clara@example.com',
      },
      {
        name: 'Peter Parker',
        email: 'peter@example.com',
      },
    ],
  });

  const now = new Date();
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const dayAfter = new Date(now);
  dayAfter.setDate(dayAfter.getDate() + 2);

  const shifts = await Promise.all([
    prisma.shift.create({
      data: {
        title: 'Pharmacy Technician',
        description: 'Assist pharmacists with medication dispensing and patient care',
        facilityName: 'Green Valley Pharmacy',
        location: '123 Main Street, Springfield, IL 62704',
        startsAt: new Date(tomorrow.setHours(9, 0, 0, 0)),
        endsAt: new Date(tomorrow.setHours(17, 0, 0, 0)),
        hourlyRateCents: 7500,
        status: 'OPEN',
      },
    }),
    prisma.shift.create({
      data: {
        title: 'Pharmacy Technician',
        description: 'Support pharmacy operations and customer service',
        facilityName: 'Green Valley Pharmacy',
        location: '2340 miles away, Springfield, IL',
        startsAt: new Date(dayAfter.setHours(9, 0, 0, 0)),
        endsAt: new Date(dayAfter.setHours(17, 0, 0, 0)),
        hourlyRateCents: 7500,
        status: 'OPEN',
      },
    }),
    prisma.shift.create({
      data: {
        title: 'Registered Nurse - ER',
        description: 'Emergency room nursing care',
        facilityName: 'Springfield Medical Center',
        location: '456 Oak Avenue, Springfield, IL 62701',
        startsAt: new Date(tomorrow.setHours(7, 0, 0, 0)),
        endsAt: new Date(tomorrow.setHours(19, 0, 0, 0)),
        hourlyRateCents: 9500,
        status: 'OPEN',
      },
    }),
    prisma.shift.create({
      data: {
        title: 'Medical Assistant',
        description: 'Support physicians with patient care and administrative tasks',
        facilityName: 'Family Health Clinic',
        location: '789 Pine Street, Springfield, IL 62702',
        startsAt: new Date(tomorrow.setHours(8, 0, 0, 0)),
        endsAt: new Date(tomorrow.setHours(16, 0, 0, 0)),
        hourlyRateCents: 6500,
        status: 'OPEN',
      },
    }),
    prisma.shift.create({
      data: {
        title: 'Certified Nursing Assistant',
        description: 'Provide basic patient care and assistance',
        facilityName: 'Sunrise Senior Living',
        location: '321 Elm Drive, Springfield, IL 62703',
        startsAt: new Date(dayAfter.setHours(6, 0, 0, 0)),
        endsAt: new Date(dayAfter.setHours(14, 0, 0, 0)),
        hourlyRateCents: 5500,
        status: 'OPEN',
      },
    }),
  ]);

  const peter = await prisma.user.findUnique({
    where: { email: 'peter@example.com' },
  });

  if (peter) {
    await prisma.application.create({
      data: {
        userId: peter.id,
        shiftId: shifts[0].id,
        status: 'APPLIED',
      },
    });

    await prisma.application.create({
      data: {
        userId: peter.id,
        shiftId: shifts[1].id,
        status: 'APPLIED',
      },
    });
  }

  console.log('✅ Seed completed successfully!');
  console.log('Created users: Alice Johnson, Bob Williams, Clara Davis, Peter Parker');
  console.log('Created 5 shifts');
  console.log('Created 2 sample applications for Peter Parker');
}

main()
  .catch((e) => {
    console.error('❌ Error during seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
