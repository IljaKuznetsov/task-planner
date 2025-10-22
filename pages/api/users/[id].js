import { DBClient } from '../../../libs/prisma/client';
import {ApiHandler} from "../../../libs/api/server/ApiHandler";

const findUser = async (req, res) => {
  let user = await DBClient.User.findUnique({
    where: { id: Number(id) }
  });

  if (!user) {
    res.status(404).json({ message: 'Not found' })
    return;
  }
  res.status(200).json(
    {
      id: user.id,
      email: user.email,
      username: user.username,
      firstName: user.firstName,
      lastName: user.lastName,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt
    }
  );
}

// ApiHandler.handle() protects API endpoint
export default ApiHandler.handle(findUser);
