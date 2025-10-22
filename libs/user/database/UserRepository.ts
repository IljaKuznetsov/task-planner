import { PrismaPromise } from '@prisma/client/runtime';
import { DBClient } from '@/libs/prisma/client';
import type { User } from '@prisma/client'
const findByEmail = (email: string): PrismaPromise<User | null> => DBClient.user
  .findFirst({where: {email}});
const passwordUpdate = (userId: number, password: string): PrismaPromise<User | null> => DBClient.user
  .update({where: {id: userId}, data: {password}});

const UserRepository = {
  findByEmail,
  passwordUpdate
}

export default UserRepository;
