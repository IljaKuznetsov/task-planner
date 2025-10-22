const bcrypt = require('bcrypt');
const appConfig = require('../../config');

module.exports = {
  hash: (password) => bcrypt.hashSync(password, Number(appConfig.getPasswordSaltRound())),
  compare: (password, hash) => bcrypt.compareSync(password, hash),
};
