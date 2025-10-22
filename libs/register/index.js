const tryRegister = async(params) => {
  // Must check if entered username and email are already in use, and if not, then register user.
  // On fail: return {success: false, message: "Username already in use" or "Email already in use"}
  const response = await fetch('api/registration/user', {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...params
    })
  });
  if (response.status === 200) {
    return {
      success: true
    }
  } else {
    return {
      success: false,
      message: (await response.json()).message
    }
  }
}

export const Registration = {
  tryRegister
}