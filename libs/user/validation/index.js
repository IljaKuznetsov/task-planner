import PasswordValidator from 'password-validator';
import EmailValidator from 'email-validator';

const requirements = {
  username: {
    minLength: 4,
    maxLength: 32,
    hasNot: '@'
    // Also no spaces
  },
  password: {
    minLength: 8,
    maxLength: 24,
    // Has uppercase
    // Has lowercase,
    hasDigits: 1
    // Has no spaces
  }
}

const passwordSchema = (new PasswordValidator())
  .is().min(requirements.password.minLength)
  .is().max(requirements.password.maxLength)
  .has().uppercase()
  .has().lowercase()
  .has().digits(requirements.password.hasDigits)
  .has().not().spaces();

const usernameSchema = (new PasswordValidator())
  .is().min(requirements.username.minLength)
  .is().max(requirements.username.maxLength)
  .has().not(requirements.username.hasNot)
  .has().not().spaces();

/**
 * @param password
 * @param confirmPassword
 *
 * @returns {boolean}
 */
const passwordConfirmValidate = (password, confirmPassword) => {
  return password === confirmPassword;
}

/**
 * @param password {String}
 * @returns {boolean}
 */
const passwordValidate = (password) => {
  return !!passwordSchema.validate(password);
}

/**
 * @param username {String}
 * @returns {boolean}
 */
const usernameValidate = (username) => {
  return !!usernameSchema.validate(username);
}

/**
 * @param firstName {String}
 * @returns {boolean}
 */
const firstNameValidate = (firstName) => {
  return !!usernameSchema.validate(firstName);
}

/**
 * @param lastNameValidate {String}
 * @returns {boolean}
 */
const lastNameValidate = (lastNameValidate) => {
  return !!usernameSchema.validate(lastNameValidate);
}

/**
 * @param email {String}
 * @returns {boolean}
 */
const emailValidate = (email) => {
  return EmailValidator.validate(email);
}

/**
 * @param user{{
 *  email:String,
 *  username:String,
 *  firstName:String,
 *  lastName:String,
 *  password:String,
 *  confirmPassword:String
 *  }}
 */
const userValidate = (user) => {
  if (!passwordValidate(user.password)){
    return {"success": false, "message": "Wrong password format"};
  }

  if (!passwordConfirmValidate(user.password, user.confirmPassword)) {
    return {"success": false, "message": "Password and confirm password are not equal"};
  }

  if (!emailValidate(user.email)) {
    return {"success": false, "message": "Wrong email format"};
  }

  if (!usernameValidate(user.username)) {
    return {"success": false, "message": "Wrong username format"};
  }

  if (!firstNameValidate(user.firstName)) {
    return {"success": false, "message": "Wrong firstName format"};
  }

  if (!lastNameValidate(user.lastName)) {
    return {"success": false, "message": "Wrong lastName format"};
  }

  return {"success": true, "message": "Ok"};
}

export const UserValidator = {
  userValidate,
  emailValidate,
  passwordValidate,
  passwordConfirmValidate,
  usernameValidate,
  firstNameValidate,
  lastNameValidate
}
