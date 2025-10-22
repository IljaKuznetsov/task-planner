import { UserValidator } from '../../../libs/user/validation';
import { DBClient } from '../../../libs/prisma/client';
const crypt = require('../../../libs/crypt');

export default async function UserRegistration(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ message: "Wrong request method" });
    return;
  }
  const { email, username, firstName, lastName, password, confirmPassword } = req.body;
  const result = UserValidator.userValidate({ email, username, firstName, lastName, password, confirmPassword });

  if (!result.success) {
    res.status(409).json({message: result.message});
    return;
  }

  const user = await DBClient.User.findFirst({
    where: { OR: [ { email }, { username } ] }
  });

  if (!!user) {
    res.status(409).json({ message: "User with email/username already exist"});
    return;
  }

  await DBClient.User.create({
    data: {
      email,
      username,
      firstName,
      lastName,
      password: crypt.hash(password)
  }});

  res.status(200).json({ message: "User has been created"});
};
