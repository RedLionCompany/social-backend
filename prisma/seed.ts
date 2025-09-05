import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const data = [
    { firstName:'Ana', lastName:'García', alias:'ana',  email:'ana@test.com',  birthDate:'1995-04-10' },
    { firstName:'Luis',lastName:'Pérez',  alias:'luis', email:'luis@test.com', birthDate:'1992-09-21' },
    { firstName:'Mia', lastName:'Lopez',  alias:'mia',  email:'mia@test.com',  birthDate:'1998-12-02' },
  ];
  for (const u of data) {
    const user = await prisma.user.create({
      data: {
        ...u,
        birthDate: new Date(u.birthDate),
        password: await bcrypt.hash('Secret123*', 10),
      },
    });
    await prisma.post.create({ data: { message: `Hola, soy ${u.alias}!`, authorId: user.id }});
  }
}

main().finally(() => prisma.$disconnect());
