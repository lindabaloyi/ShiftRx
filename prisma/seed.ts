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
  const threeDays = new Date(now);
  threeDays.setDate(threeDays.getDate() + 3);
  const fourDays = new Date(now);
  fourDays.setDate(fourDays.getDate() + 4);
  const fiveDays = new Date(now);
  fiveDays.setDate(fiveDays.getDate() + 5);

  const shifts = await Promise.all([
    // Pharmacy shifts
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
        title: 'Pharmacy Technician - Night Shift',
        description: 'Overnight pharmacy support for 24-hour location',
        facilityName: 'MediPlus Pharmacy',
        location: '890 Commerce Blvd, Springfield, IL 62705',
        startsAt: new Date(dayAfter.setHours(22, 0, 0, 0)),
        endsAt: new Date(dayAfter.setHours(6, 0, 0, 0) + 86400000), // Next day
        hourlyRateCents: 8500,
        status: 'OPEN',
      },
    }),

    // Nursing shifts
    prisma.shift.create({
      data: {
        title: 'Registered Nurse - ER',
        description: 'Emergency room nursing care for critical patients',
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
        title: 'Registered Nurse - ICU',
        description: 'Intensive care unit nursing for critically ill patients',
        facilityName: 'Memorial Hospital',
        location: '2200 Hospital Drive, Springfield, IL 62708',
        startsAt: new Date(threeDays.setHours(19, 0, 0, 0)),
        endsAt: new Date(threeDays.setHours(7, 0, 0, 0) + 86400000), // Night shift
        hourlyRateCents: 11000,
        status: 'OPEN',
      },
    }),
    prisma.shift.create({
      data: {
        title: 'Pediatric Nurse',
        description: 'Provide compassionate care for children and infants',
        facilityName: 'Sunshine Children\'s Clinic',
        location: '555 Rainbow Lane, Springfield, IL 62710',
        startsAt: new Date(fourDays.setHours(8, 0, 0, 0)),
        endsAt: new Date(fourDays.setHours(16, 0, 0, 0)),
        hourlyRateCents: 8800,
        status: 'OPEN',
      },
    }),
    prisma.shift.create({
      data: {
        title: 'Travel Nurse - Med/Surg',
        description: 'Medical-surgical nursing, 13-week contract available',
        facilityName: 'Riverside General Hospital',
        location: '1800 River Road, Springfield, IL 62711',
        startsAt: new Date(fiveDays.setHours(15, 0, 0, 0)),
        endsAt: new Date(fiveDays.setHours(3, 0, 0, 0) + 86400000), // Evening shift
        hourlyRateCents: 10500,
        status: 'OPEN',
      },
    }),

    // Medical Assistant shifts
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
        title: 'Certified Medical Assistant - Urgent Care',
        description: 'Fast-paced urgent care environment, triage experience preferred',
        facilityName: 'QuickCare Urgent Care',
        location: '3300 Highway 55, Springfield, IL 62712',
        startsAt: new Date(threeDays.setHours(12, 0, 0, 0)),
        endsAt: new Date(threeDays.setHours(20, 0, 0, 0)),
        hourlyRateCents: 7200,
        status: 'OPEN',
      },
    }),

    // CNA shifts
    prisma.shift.create({
      data: {
        title: 'Certified Nursing Assistant',
        description: 'Provide basic patient care and assistance with daily activities',
        facilityName: 'Sunrise Senior Living',
        location: '321 Elm Drive, Springfield, IL 62703',
        startsAt: new Date(dayAfter.setHours(6, 0, 0, 0)),
        endsAt: new Date(dayAfter.setHours(14, 0, 0, 0)),
        hourlyRateCents: 5500,
        status: 'OPEN',
      },
    }),
    prisma.shift.create({
      data: {
        title: 'CNA - Memory Care Unit',
        description: 'Specialized care for residents with Alzheimer\'s and dementia',
        facilityName: 'Golden Years Memory Care',
        location: '4100 Peaceful Path, Springfield, IL 62715',
        startsAt: new Date(fourDays.setHours(14, 0, 0, 0)),
        endsAt: new Date(fourDays.setHours(22, 0, 0, 0)),
        hourlyRateCents: 6200,
        status: 'OPEN',
      },
    }),

    // Specialized roles
    prisma.shift.create({
      data: {
        title: 'Phlebotomist',
        description: 'Perform blood draws and specimen collection',
        facilityName: 'LabCorp Collection Center',
        location: '1500 Medical Plaza, Springfield, IL 62707',
        startsAt: new Date(tomorrow.setHours(6, 0, 0, 0)),
        endsAt: new Date(tomorrow.setHours(10, 0, 0, 0)),
        hourlyRateCents: 6800,
        status: 'OPEN',
      },
    }),
    prisma.shift.create({
      data: {
        title: 'Respiratory Therapist',
        description: 'Provide respiratory care and ventilator management',
        facilityName: 'Central Illinois Hospital',
        location: '2800 Health Center Blvd, Springfield, IL 62713',
        startsAt: new Date(threeDays.setHours(11, 0, 0, 0)),
        endsAt: new Date(threeDays.setHours(23, 0, 0, 0)),
        hourlyRateCents: 9800,
        status: 'OPEN',
      },
    }),
    prisma.shift.create({
      data: {
        title: 'Physical Therapy Assistant',
        description: 'Assist physical therapists with patient rehabilitation',
        facilityName: 'Advance Rehab & Wellness',
        location: '6200 Fitness Way, Springfield, IL 62716',
        startsAt: new Date(fourDays.setHours(9, 0, 0, 0)),
        endsAt: new Date(fourDays.setHours(17, 0, 0, 0)),
        hourlyRateCents: 7800,
        status: 'OPEN',
      },
    }),
    prisma.shift.create({
      data: {
        title: 'Surgical Technologist',
        description: 'Assist in operating room procedures and sterilization',
        facilityName: 'Springfield Surgery Center',
        location: '5500 Surgical Drive, Springfield, IL 62714',
        startsAt: new Date(fiveDays.setHours(5, 30, 0, 0)),
        endsAt: new Date(fiveDays.setHours(13, 30, 0, 0)),
        hourlyRateCents: 9200,
        status: 'OPEN',
      },
    }),
    prisma.shift.create({
      data: {
        title: 'Dental Hygienist',
        description: 'Perform dental cleanings and patient education',
        facilityName: 'Bright Smiles Dental',
        location: '7700 Tooth Lane, Springfield, IL 62717',
        startsAt: new Date(tomorrow.setHours(10, 0, 0, 0)),
        endsAt: new Date(tomorrow.setHours(18, 0, 0, 0)),
        hourlyRateCents: 8500,
        status: 'OPEN',
      },
    }),
    prisma.shift.create({
      data: {
        title: 'Radiology Technician',
        description: 'Perform X-rays and imaging procedures',
        facilityName: 'Advanced Imaging Center',
        location: '3900 Scan Street, Springfield, IL 62718',
        startsAt: new Date(dayAfter.setHours(13, 0, 0, 0)),
        endsAt: new Date(dayAfter.setHours(21, 0, 0, 0)),
        hourlyRateCents: 8800,
        status: 'OPEN',
      },
    }),
    prisma.shift.create({
      data: {
        title: 'Dialysis Technician',
        description: 'Operate dialysis equipment and monitor patients',
        facilityName: 'Renal Care Partners',
        location: '8100 Kidney Court, Springfield, IL 62719',
        startsAt: new Date(threeDays.setHours(5, 0, 0, 0)),
        endsAt: new Date(threeDays.setHours(13, 0, 0, 0)),
        hourlyRateCents: 7600,
        status: 'OPEN',
      },
    }),
    prisma.shift.create({
      data: {
        title: 'Mental Health Technician',
        description: 'Support patients in psychiatric care facility',
        facilityName: 'Serenity Behavioral Health',
        location: '9200 Calm Circle, Springfield, IL 62720',
        startsAt: new Date(fourDays.setHours(16, 0, 0, 0)),
        endsAt: new Date(fourDays.setHours(0, 0, 0, 0) + 86400000),
        hourlyRateCents: 7400,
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
        shiftId: shifts[0].id, // Pharmacy Technician
        status: 'APPLIED',
      },
    });

    await prisma.application.create({
      data: {
        userId: peter.id,
        shiftId: shifts[4].id, // Pediatric Nurse
        status: 'APPLIED',
      },
    });
  }

  console.log('✅ Seed completed successfully!');
  console.log('Created users: Alice Johnson, Bob Williams, Clara Davis, Peter Parker');
  console.log(`Created ${shifts.length} shifts with variety across healthcare specialties`);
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
