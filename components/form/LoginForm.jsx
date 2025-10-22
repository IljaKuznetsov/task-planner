import {useState, useEffect} from 'react';
import {
    Button,
    Checkbox,
    FormControl,
    FormControlLabel,
} from "@mui/material";
import LoginInput from "../inputs/LoginInput";
import PasswordInput from "../inputs/PasswordInput";
import Router from "next/router";
import s from "styles/pages/Login.module.scss"
import AppStorage from "@/libs/localStorage/AppStorage";

const ref = {handler: () => {}}

export default function LoginForm ({onSubmit}) {
    const [login, setLogin] = useState(AppStorage.AuthStorage.lastLoggedRememberedUserLogin);
    const [loginValid, setLoginValid] = useState(false);
    const [password, setPassword] = useState("");
    const [passwordValid, setPasswordValid] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const submitPressed = () => {
        if (loginValid && passwordValid) {
            onSubmit({login, password, rememberMe});
        }
    }

    function onKeyPressed(e) {
      if (e.key === "Enter" && loginValid && passwordValid) {
        submitPressed()
      }
    }

    ref.handler = onKeyPressed

    useEffect(() => {
      const func = (e) => ref.handler(e)

      if (window) {
        window.addEventListener('keyup', func)
      }

      return () => {
        window.removeEventListener('keyup', func)
      }
    }, [])

    return (
        <div style={{display: 'flex', flexDirection: 'column'}}>
            <LoginInput login={login} onLoginChange={setLogin} onLoginValidChange={setLoginValid}/>
            <br/>
            <PasswordInput password={password} onPasswordChange={setPassword} onPasswordValidChange={(valid) => {setPasswordValid(valid)}}/>
            <Button className={s.tinyButton} onClick={() => Router.push("/passwordRestore")}>Restore password</Button>
            <FormControl>
                <FormControlLabel control={<Checkbox checked={rememberMe} onClick={() => {setRememberMe(!rememberMe)}}/>} label={"Remember me"}/>
            </FormControl>
            <br/>
            <Button variant="outlined" disabled={!(loginValid && passwordValid)} disableElevation onClick={submitPressed}>
                Login
            </Button>
            <br/>
        </div>
    )
}