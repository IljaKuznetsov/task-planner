import { User, PasswordReset } from '@prisma/client';
import { PrismaPromise } from '@prisma/client/runtime';
import { DBClient } from '@/libs/prisma/client';

const create = (user: User, token: string): PrismaPromise<PasswordReset | null> => DBClient.passwordReset.create({
  data: {
    userId: user.id,
    token
  }
});

const findByToken = (token: string): PrismaPromise<PasswordReset | null> => DBClient.passwordReset.findFirst({
  where: { token }
});

const _delete = (token: string): PrismaPromise<PasswordReset | null> => DBClient.passwordReset.delete({
  where: { token }
});

const PasswordResetRepository = {
  create,
  findByToken,
  delete: _delete
}

export default PasswordResetRepository;
