import jwt from "jsonwebtoken";
import crypt from "../../../libs/crypt";
import config from "../../../config";
import { DBClient } from '../../../libs/prisma/client';

export default async function Signup(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ message: "Wrong request method" });
    return;
  }

  const { login, password, rememberMe } = req.body;
  const user = await DBClient.User.findFirst({
    where: { OR: [ { email: login}, { username: login } ] }
  });

  if (!user || !crypt.compare(password, user.password)) {
    res.status(401).json({ message: "Wrong login/password" });
    return;
  }
  const expiresIn = rememberMe ? config.getJwtExpiresInRememberMe() : config.getJwtExpiresIn();
  res.status(200).json({
      id: user.id,
      email: user.email,
      username: user.username,
      firstName: user.firstName,
      lastName: user.lastName,
      token: jwt.sign({ userId: user.id }, config.getJwtSecret(), { expiresIn })
    }
  );
}
