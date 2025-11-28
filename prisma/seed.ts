import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Clean existing data
  console.log('🧹 Cleaning existing data...');
  await prisma.notification.deleteMany();
  await prisma.aIInsight.deleteMany();
  await prisma.trainingSuggestion.deleteMany();
  await prisma.sessionNote.deleteMany();
  await prisma.attendanceRecord.deleteMany();
  await prisma.trainingSession.deleteMany();
  await prisma.recurringTraining.deleteMany();
  await prisma.groupMembership.deleteMany();
  await prisma.trainingGroup.deleteMany();
  await prisma.trainerHours.deleteMany();
  await prisma.competitionResult.deleteMany();
  await prisma.competition.deleteMany();
  await prisma.athleteProfile.deleteMany();
  await prisma.trainerProfile.deleteMany();
  await prisma.departmentMembership.deleteMany();
  await prisma.clubMembership.deleteMany();
  await prisma.waitlistEntry.deleteMany();
  await prisma.announcement.deleteMany();
  await prisma.document.deleteMany();
  await prisma.subscription.deleteMany();
  await prisma.sportDepartment.deleteMany();
  await prisma.club.deleteMany();
  await prisma.session.deleteMany();
  await prisma.account.deleteMany();
  await prisma.user.deleteMany();

  // Create demo users
  console.log('👤 Creating demo users...');

  const ownerUser = await prisma.user.create({
    data: {
      email: 'owner@svesting.de',
      firstName: 'Viktor',
      lastName: 'Vorstand',
      locale: 'de',
      emailVerified: new Date(),
      // Password: "Password123!" - In production, use bcrypt
      passwordHash: '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/X4.NUqrOFPLljMoFG',
    },
  });

  const adminUser = await prisma.user.create({
    data: {
      email: 'admin@svesting.de',
      firstName: 'Alex',
      lastName: 'Admin',
      locale: 'de',
      emailVerified: new Date(),
      passwordHash: '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/X4.NUqrOFPLljMoFG',
    },
  });

  const trainerUser = await prisma.user.create({
    data: {
      email: 'trainer@svesting.de',
      firstName: 'Tanja',
      lastName: 'Trainer',
      locale: 'de',
      emailVerified: new Date(),
      passwordHash: '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/X4.NUqrOFPLljMoFG',
    },
  });

  const athleteUser = await prisma.user.create({
    data: {
      email: 'athlete@svesting.de',
      firstName: 'Anna',
      lastName: 'Athletin',
      locale: 'de',
      emailVerified: new Date(),
      passwordHash: '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/X4.NUqrOFPLljMoFG',
    },
  });

  const parentUser = await prisma.user.create({
    data: {
      email: 'parent@svesting.de',
      firstName: 'Petra',
      lastName: 'Parent',
      locale: 'de',
      emailVerified: new Date(),
      passwordHash: '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/X4.NUqrOFPLljMoFG',
    },
  });

  // Create demo club
  console.log('🏢 Creating demo club...');

  const club = await prisma.club.create({
    data: {
      slug: 'svesting',
      name: 'SV Esting',
      description: 'Sportverein Esting 1921 e.V.',
      email: 'info@svesting.de',
      website: 'https://svesting.de',
      city: 'Esting',
      postalCode: '82272',
      country: 'DE',
      createdById: ownerUser.id,
    },
  });

  // Create club subscription
  await prisma.subscription.create({
    data: {
      clubId: club.id,
      plan: 'CLUB_PRO',
      status: 'ACTIVE',
      maxAthletes: 999,
      maxTrainers: 999,
      maxGroups: 999,
      aiSuggestionsLimit: 999,
    },
  });

  // Create club memberships
  await prisma.clubMembership.create({
    data: {
      userId: ownerUser.id,
      clubId: club.id,
      roles: ['OWNER'],
      status: 'ACTIVE',
      acceptedAt: new Date(),
    },
  });

  await prisma.clubMembership.create({
    data: {
      userId: adminUser.id,
      clubId: club.id,
      roles: ['ADMIN'],
      status: 'ACTIVE',
      acceptedAt: new Date(),
    },
  });

  // Create gymnastics department
  console.log('🤸 Creating gymnastics department...');

  const department = await prisma.sportDepartment.create({
    data: {
      clubId: club.id,
      slug: 'svesting-turnen',
      name: 'SV Esting - Turnabteilung',
      shortName: 'Turnabteilung',
      description: 'Wettkampf- und Breitensportturnen für alle Altersklassen',
      sportId: 'gymnastics',
      email: 'turnen@svesting.de',
      city: 'Esting',
      postalCode: '82272',
      country: 'DE',
      createdById: adminUser.id,
    },
  });

  // Create department memberships
  const adminMembership = await prisma.departmentMembership.create({
    data: {
      userId: adminUser.id,
      departmentId: department.id,
      roles: ['ADMIN', 'TRAINER'],
      status: 'ACTIVE',
      acceptedAt: new Date(),
    },
  });

  const trainerMembership = await prisma.departmentMembership.create({
    data: {
      userId: trainerUser.id,
      departmentId: department.id,
      roles: ['TRAINER'],
      status: 'ACTIVE',
      acceptedAt: new Date(),
    },
  });

  const athleteMembership = await prisma.departmentMembership.create({
    data: {
      userId: athleteUser.id,
      departmentId: department.id,
      roles: ['ATHLETE'],
      status: 'ACTIVE',
      acceptedAt: new Date(),
    },
  });

  await prisma.departmentMembership.create({
    data: {
      userId: parentUser.id,
      departmentId: department.id,
      roles: ['PARENT'],
      status: 'ACTIVE',
      acceptedAt: new Date(),
    },
  });

  // Create profiles
  console.log('📝 Creating profiles...');

  await prisma.trainerProfile.create({
    data: {
      membershipId: adminMembership.id,
      qualifications: ['B-Lizenz', 'C-Lizenz'],
      specializations: ['floor', 'vault', 'beam'],
    },
  });

  const trainerProfile = await prisma.trainerProfile.create({
    data: {
      membershipId: trainerMembership.id,
      qualifications: ['C-Lizenz'],
      specializations: ['floor', 'bars'],
    },
  });

  const athleteProfile = await prisma.athleteProfile.create({
    data: {
      membershipId: athleteMembership.id,
      dateOfBirth: new Date('2010-05-15'),
      gender: 'FEMALE',
      parentUserId: parentUser.id,
      parentRelation: 'mother',
    },
  });

  // Create training groups
  console.log('👥 Creating training groups...');

  const wettkampfGruppe = await prisma.trainingGroup.create({
    data: {
      departmentId: department.id,
      name: 'Wettkampfgruppe D-Jugend',
      description: 'Wettkampfturnen für D-Jugend (10-12 Jahre)',
      categoryId: 'd-jugend',
      color: '#3b82f6',
      maxAthletes: 15,
      trainers: {
        connect: [{ id: trainerProfile.id }],
      },
    },
  });

  await prisma.trainingGroup.create({
    data: {
      departmentId: department.id,
      name: 'Anfänger',
      description: 'Einsteiger-Gruppe für Kinder ab 5 Jahren',
      categoryId: 'minis',
      color: '#22c55e',
      maxAthletes: 20,
    },
  });

  // Add athlete to group
  await prisma.groupMembership.create({
    data: {
      groupId: wettkampfGruppe.id,
      athleteProfileId: athleteProfile.id,
      isPrimary: true,
    },
  });

  // Create recurring training
  console.log('📅 Creating recurring training schedule...');

  const recurringTraining = await prisma.recurringTraining.create({
    data: {
      groupId: wettkampfGruppe.id,
      dayOfWeek: 2, // Tuesday
      startTime: '17:00',
      endTime: '19:00',
      location: 'Sporthalle Esting',
    },
  });

  await prisma.recurringTraining.create({
    data: {
      groupId: wettkampfGruppe.id,
      dayOfWeek: 4, // Thursday
      startTime: '17:00',
      endTime: '19:00',
      location: 'Sporthalle Esting',
    },
  });

  // Create sample sessions
  console.log('🏋️ Creating sample training sessions...');

  const today = new Date();
  const nextTuesday = new Date(today);
  nextTuesday.setDate(today.getDate() + ((2 - today.getDay() + 7) % 7));

  const session1 = await prisma.trainingSession.create({
    data: {
      departmentId: department.id,
      groupId: wettkampfGruppe.id,
      recurringId: recurringTraining.id,
      date: nextTuesday,
      startTime: '17:00',
      endTime: '19:00',
      location: 'Sporthalle Esting',
      status: 'SCHEDULED',
      focusAreas: ['floor', 'vault'],
    },
  });

  // Create attendance record
  await prisma.attendanceRecord.create({
    data: {
      sessionId: session1.id,
      athleteProfileId: athleteProfile.id,
      status: 'PRESENT',
      arrivedAt: new Date(`${nextTuesday.toISOString().split('T')[0]}T17:00:00`),
    },
  });

  // Create a past session with notes
  const lastTuesday = new Date(today);
  lastTuesday.setDate(today.getDate() - ((today.getDay() + 5) % 7));

  const session2 = await prisma.trainingSession.create({
    data: {
      departmentId: department.id,
      groupId: wettkampfGruppe.id,
      recurringId: recurringTraining.id,
      date: lastTuesday,
      startTime: '17:00',
      endTime: '19:00',
      location: 'Sporthalle Esting',
      status: 'COMPLETED',
      focusAreas: ['beam', 'conditioning'],
    },
  });

  await prisma.attendanceRecord.create({
    data: {
      sessionId: session2.id,
      athleteProfileId: athleteProfile.id,
      status: 'PRESENT',
    },
  });

  await prisma.sessionNote.create({
    data: {
      sessionId: session2.id,
      trainerProfileId: trainerProfile.id,
      content:
        'Anna hat heute große Fortschritte auf dem Schwebebalken gemacht. Der Handstand wird stabiler, aber die Landung nach dem Rad braucht noch Übung. Insgesamt sehr motiviert und konzentriert.',
    },
  });

  // Create a competition
  console.log('🏆 Creating sample competition...');

  const nextMonth = new Date(today);
  nextMonth.setMonth(today.getMonth() + 1);

  await prisma.competition.create({
    data: {
      departmentId: department.id,
      name: 'Bezirksmeisterschaft D-Jugend',
      type: 'CHAMPIONSHIP',
      description: 'Bezirksmeisterschaft für die D-Jugend Wettkampfturner',
      date: nextMonth,
      startTime: '09:00',
      endTime: '18:00',
      location: 'Sporthalle München-Nord',
      address: 'Sportplatz 1, 80939 München',
      registrationDeadline: new Date(nextMonth.getTime() - 14 * 24 * 60 * 60 * 1000),
    },
  });

  console.log('✅ Database seed completed successfully!');
  console.log('');
  console.log('Demo accounts created:');
  console.log('  - owner@svesting.de (Club Owner)');
  console.log('  - admin@svesting.de (Department Admin & Trainer)');
  console.log('  - trainer@svesting.de (Trainer)');
  console.log('  - athlete@svesting.de (Athlete)');
  console.log('  - parent@svesting.de (Parent)');
  console.log('');
  console.log('Password for all accounts: Password123!');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error('❌ Seed failed:', e);
    await prisma.$disconnect();
    process.exit(1);
  });
