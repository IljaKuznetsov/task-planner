module.exports = {
  getJwtSecret: () => process.env.JWT_SECRET,
  getJwtExpiresIn: () => process.env.JWT_EXPIRES_IN,
  getJwtExpiresInRememberMe: () => process.env.JWT_EXPIRES_IN_REMEMBER_ME,
  getPasswordSaltRound: () => process.env.PASSWORD_SALT_ROUNDS,
  getApiPublicRoutes: () => [
    '/api/auth/signup'
    // should be register endpoint here
  ]
}
