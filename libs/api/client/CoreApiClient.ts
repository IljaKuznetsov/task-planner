import {UserStorage} from '../../user/storage';
import {NotificationType, Notify} from "@/service/Notification";

const getAuthHeader = (): {Authorization: string} | {} => {
  const user = UserStorage.get();
  return (user && user.token) ? { Authorization: `Bearer ${user.token}` } : {};
}

function convertToType<T>(res: Response): Promise<T> {
  if (res.status === 401) {
    // @ts-ignore
    return new Promise<T>(() => {window.location = "/login"});
  }

  return res.json() as Promise<T>;
}

function get<T>(url: string): Promise<T> {
  return fetch(url, {
    method: 'GET',
    headers: getAuthHeader()
  }).then(convertToType<T>)
    .catch(error => {
      Notify("Something went wrong...", NotificationType.ERROR)
      throw error
    });
}

function post<T>(url: string, body: {}): Promise<T> {
  return fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...getAuthHeader() },
    credentials: 'include',
    body: JSON.stringify(body)
  }).then(convertToType<T>)
    .catch(error => {
      Notify("Something went wrong...", NotificationType.ERROR)
      throw error
    });
}

function put<T>(url: string, body: {}): Promise<T> {
  return fetch(url, {
    method: 'PUT',
    headers: {'Content-Type': 'application/json', ...getAuthHeader()},
    body: JSON.stringify(body)
  }).then(convertToType<T>)
    .catch(error => {
      Notify("Something went wrong...", NotificationType.ERROR)
      throw error
    });
}

// prefixed with underscored because delete is a reserved word in javascript
function _delete<T>(url: string, body:{}): Promise<T> {
  return fetch(url, {
    method: 'DELETE',
    headers: {'Content-Type': 'application/json', ...getAuthHeader()},
    body: JSON.stringify(body || {})
  }).then(convertToType<T>)
    .catch(error => {
      Notify("Something went wrong...", NotificationType.ERROR)
      throw error
    });
}


function options<T> (url: string, body: {}): Promise<T> {
  return fetch(url, {
    method: 'OPTIONS',
    headers: {'Content-Type': 'application/json', ...getAuthHeader()},
    body: JSON.stringify(body)
  }).then(convertToType<T>)
    .catch(error => {
      Notify("Something went wrong...", NotificationType.ERROR)
      throw error
    });
}

export const CoreApiClient = {
  get,
  post,
  put,
  delete: _delete,
  options
}
