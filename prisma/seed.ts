import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const roles = ['ADMIN', 'CUSTOMER', 'FREELANCER'];

  for (const name of roles) {
    await prisma.role.upsert({
      where: { name },
      update: {},
      create: { name }
    });
  }

  const customer = await prisma.user.upsert({
    where: { email: 'jane.customer@example.com' },
    update: {},
    create: {
      email: 'jane.customer@example.com',
      password: '$2b$10$placeholderplaceholderplaceho',
      name: 'Jane Customer',
      roleId: (await prisma.role.findUnique({ where: { name: 'CUSTOMER' } }))!.id
    }
  });

  const freelancerUser = await prisma.user.upsert({
    where: { email: 'alex.freelancer@example.com' },
    update: {},
    create: {
      email: 'alex.freelancer@example.com',
      password: '$2b$10$placeholderplaceholderplaceho',
      name: 'Alex Freelancer',
      roleId: (await prisma.role.findUnique({ where: { name: 'FREELANCER' } }))!.id
    }
  });

  await prisma.freelancerProfile.upsert({
    where: { userId: freelancerUser.id },
    update: {},
    create: {
      userId: freelancerUser.id,
      bio: 'Experienced handyman and small repairs specialist',
      hourlyRate: 25,
      fixedRate: 100
    }
  });

  console.log('Seed finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
