const restorePassword = async(params) => {
  // Must set new password in database, if code from password restoration email is correct
  return {
    success: true
  }
}

const requestPasswordRestoration = async(params) => {
  // Must send email with password reset link
  return {
    success: true
  }
}

export const PasswordRestore = {
  requestPasswordRestoration,
  restorePassword
}