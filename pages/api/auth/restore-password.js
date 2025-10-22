import { DBClient } from '../../../libs/prisma/client';
import crypt from "../../../libs/crypt";

export default async function RestorePassword(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ message: "Wrong request method" });
    return;
  }

  const { login, newPassword, token } = req.body;
  const user = await DBClient.User.findFirst({
    where: { OR: [ { email: login}, { username: login } ] }
  });

  if (!user) {
    res.status(401).json({ message: `User with login [${login}] does not exist` })
    return
  }

  user.password = crypt.hash(newPassword)

  await DBClient.User.update({
    where: {
      id: user.id
    },
    data: user
  })

  // TODO Ensure that this token allows changing password of this user

  if (!user) {
    res.status(401).json({ message: "Wrong login" }).end();
    return;
  }

  res.status(200).end()
}
