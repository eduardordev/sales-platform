const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function seedDiscountCodes() {
  try {
    console.log('Seeding discount codes with Prisma...');
    
    await prisma.discountCode.upsert({
      where: { code: 'PROD01' },
      update: {
        type: 'all',
        value: 10,
        description: '10% off all products',
        category: null,
        productIds: null,
        isActive: true
      },
      create: {
        code: 'PROD01',
        type: 'all',
        value: 10,
        description: '10% off all products',
        category: null,
        productIds: null,
        isActive: true
      }
    });
    
    await prisma.discountCode.upsert({
      where: { code: 'SERVI01' },
      update: {
        type: 'category',
        value: 15,
        description: '15% off electronics',
        category: 'electronics',
        productIds: null,
        isActive: true
      },
      create: {
        code: 'SERVI01',
        type: 'category',
        value: 15,
        description: '15% off electronics',
        category: 'electronics',
        productIds: null,
        isActive: true
      }
    });
    
    console.log('Discount codes seeded successfully');
    
    const discountCodes = await prisma.discountCode.findMany();
    console.log('Current discount codes:', discountCodes);
    
  } catch (error) {
    console.error('Error seeding discount codes:', error);
  } finally {
    await prisma.$disconnect();
  }
}

seedDiscountCodes();
