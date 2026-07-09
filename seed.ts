import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'CSC@2024#21Sep', 12);

  await prisma.user.upsert({
    where: { username: process.env.ADMIN_USERNAME || 'admin' },
    update: {},
    create: {
      username: process.env.ADMIN_USERNAME || 'admin',
      name: process.env.ADMIN_NAME || 'محمد الحسني',
      password: hashedPassword,
      role: 'admin',
    },
  });

  // Seed banners
  await prisma.banner.createMany({
    skipDuplicates: true,
    data: [
      {
        title: 'مؤتمر البحث العلمي السنوي',
        description: 'انضم إلينا في المؤتمر العلمي السنوي - كلية الطب والجراحة',
        imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&h=400&fit=crop',
        linkUrl: '#',
        order: 1,
        active: true,
      },
      {
        title: 'ورشة عمل الأبحاث الطبية',
        description: 'تعلم أحدث منهجيات البحث العلمي مع نخبة من الأساتذة',
        imageUrl: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=1200&h=400&fit=crop',
        linkUrl: '#',
        order: 2,
        active: true,
      },
      {
        title: 'يوم التمريض العالمي',
        description: 'احتفالية خاصة بيوم التمريض العالمي - كلية التمريض العالي',
        imageUrl: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1200&h=400&fit=crop',
        linkUrl: '#',
        order: 3,
        active: true,
      },
    ],
  });

  console.log('✅ Database seeded successfully');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
