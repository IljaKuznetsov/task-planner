const createResponse = (success, message) => {
  return {success, message};
}

const createSuccess = (message) => {
  return createResponse(true, message);
}

const createFail = (message) => {
  return createResponse(false, message);
}

export const Response = {
  createResponse,
  createSuccess,
  createFail
}
