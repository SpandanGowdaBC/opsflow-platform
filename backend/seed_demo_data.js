const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

async function seed() {
  const password = process.env.OPSFLOW_DEMO_PASSWORD;
  if (!password) return;
  const email = 'owner@opsflow.example';
  const hash = await bcrypt.hash(password, 12);
  await prisma.$transaction(async tx => {
    // Seed only a fresh database. Never attach examples to an existing tenant.
    if (await tx.business.findFirst({ select: { id: true } })) return;
    const { id: businessId } = await tx.business.create({
      data: { name: 'ZenCare Demo', email, onboardingComplete: true }
    });
    await tx.user.create({ data: {
      businessId, email, password: hash, firstName: 'Demo', lastName: 'Owner', role: 'OWNER'
    } });
    const service = await tx.service.create({
      data: { businessId, name: 'Consultation', duration: 30 }
    });
    const startTime = new Date(Date.now() + 86400000);
    await tx.booking.create({ data: {
      businessId, serviceId: service.id, customerName: 'Alex Demo',
      customerEmail: 'alex@example.org', startTime,
      endTime: new Date(startTime.getTime() + 1800000), status: 'CONFIRMED'
    } });
    await tx.lead.create({ data: {
      businessId, firstName: 'Sam', lastName: 'Demo', email: 'sam@example.org', source: 'web'
    } });
    await tx.inventoryItem.create({ data: {
      businessId, name: 'Welcome kits', currentStock: 12, unit: 'pieces'
    } });
  });
}

seed().catch(error => {
  console.error('Demo setup failed', error.code || error.name);
  process.exitCode = 1;
}).finally(() => prisma.$disconnect());
