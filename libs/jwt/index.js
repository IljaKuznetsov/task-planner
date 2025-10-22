import { decode } from 'jsonwebtoken';

/**
 * Check if token exists and not expired
 * @param token {String}
 * @returns {boolean}
 */
const valid = (token) => {
    if (!token) {
      return false;
    }
    const decodedToken = decode(token);
    return !decodedToken || !decodedToken.exp || Date.now() >= decodedToken.exp * 1000;
}

export const JwtUtils = {
  valid
}
