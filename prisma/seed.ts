import { PrismaClient } from '@prisma/client'
const crypt = require('../libs/crypt');
const prisma = new PrismaClient();

async function main() {
  const rodion = await prisma.user.upsert({
    where: {email: 'rodion@gmail.com'},
    update: {},
    create: {
      email: 'rodion@gmail.com',
      username: 'rsmakota',
      firstName: 'Rodion',
      lastName: 'Smakota',
      password: crypt.hash('1SomePass#'),
      tasks: {
        create: [
          {
            title: 'feed cat',
            type: 'CHECK',
            description: 'Don\'t forget to feed your cat',
            status: 'TODO'
          }
        ]
      }
    }
  });
  const ilja = await prisma.user.upsert({
    where: {email: 'untured12345678901@gmail.com'},
    update: {},
    create: {
      email: 'untured12345678901@gmail.com',
      username: 'untured',
      firstName: 'Ilja',
      lastName: 'Kuznetsov',
      password: crypt.hash('123Qwerty'),
      tasks: {
        create: [
          {
            title: 'buy milk',
            type: 'CHECK',
            description: 'Don\'t forget to buy milk',
            status: 'TODO'
          }
        ]
      }
    }
  });
}
main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  })
