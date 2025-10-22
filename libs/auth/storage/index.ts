import {BehaviorSubject} from "rxjs";
import {AppStorageKeys} from "@/libs/localStorage/appStorageKeys";

interface AuthData {
  lastLoggedRememberedUserLogin: string
}

function getDefValue() {
  return {
    lastLoggedRememberedUserLogin: ''
  }
}

const authData: BehaviorSubject<AuthData> = new BehaviorSubject((() => {
  if (typeof window === "undefined") {
    return getDefValue()
  }
  if (!localStorage.getItem(AppStorageKeys.AuthStorage)) {
    return getDefValue()
  }
  
  let result
  try {
    result = JSON.parse(localStorage.getItem(AppStorageKeys.AuthStorage) as string) as AuthData
  } catch {
    localStorage.setItem(AppStorageKeys.AuthStorage, JSON.stringify(getDefValue()))
    result = getDefValue()
  }
  
  return result
})());

const get = (): AuthData => authData.value;

const set = (newAuthData: AuthData) => {
  authData.next(newAuthData);
  localStorage.setItem(AppStorageKeys.AuthStorage, JSON.stringify(newAuthData));
}
const clear = () => {
  localStorage.setItem(AppStorageKeys.AuthStorage, JSON.stringify(getDefValue()));
  authData.next(getDefValue());
}

const empty = {
  get lastLoggedRememberedUser(): boolean {
    return Boolean(get().lastLoggedRememberedUserLogin)
  }
}

const AuthStorage = {
  get lastLoggedRememberedUserLogin() {
    return get().lastLoggedRememberedUserLogin
  },
  set lastLoggedRememberedUserLogin(value: string) {
    set({
      ...get(),
      lastLoggedRememberedUserLogin: value
    })
  },
  isEmpty: empty
}

export default AuthStorage