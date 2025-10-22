import { BehaviorSubject } from 'rxjs';
import {AppStorageKeys} from "../../localStorage/appStorageKeys";

const userSubject = new BehaviorSubject(typeof window !== 'undefined' && JSON.parse(localStorage.getItem(AppStorageKeys.UserStorage)));
/**
 * @returns {{id:String, email:String, username:String, firstName:String, lastName:String, token:String}}
 */
const get = () => userSubject.value || {};

/**
 * @param user {{id:String, email:String, username:String, firstName:String, lastName:String, token:String}}
 */
const set = (user) => {
  userSubject.next(user);
  localStorage.setItem(AppStorageKeys.UserStorage, JSON.stringify(user));
}

const clear = () => {
  localStorage.removeItem(AppStorageKeys.UserStorage);
  userSubject.next(null);
}

/**
 * @returns {boolean}
 */
const empty = () => {
  return !userSubject.value;
}

export const UserStorage = {
  get,
  set,
  clear,
  empty
}
