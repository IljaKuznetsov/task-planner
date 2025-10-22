import { expressjwt } from 'express-jwt';
import appConfig from '../../../config';
import util from 'util';

const jwtMiddleware = (req, res) => {
  const middleware = expressjwt({ secret: appConfig.getJwtSecret(), algorithms: ['HS256'] }).unless({
    path: appConfig.getApiPublicRoutes()
  });

  return util.promisify(middleware)(req, res);
};

const error = (err, res) => {
  if (typeof (err) === 'string') {
    // custom application error
    return res.status(400).json({ message: err });
  }

  if (err.name === 'UnauthorizedError') {
    // jwt authentication error
    return res.status(401).json({ message: 'Invalid Token' });
  }

  // default to 500 server error
  return res.status(500).json({ message: err.message });
}

const handle = (handler) => {
  return async (req, res) => {
    try {
      // global middleware
      await jwtMiddleware(req, res);

      // route handler
      await handler(req, res);
    } catch (err) {
      // global error handler
      error(err, res);
    }
  }
}

export const ApiHandler = {
  handle
}
