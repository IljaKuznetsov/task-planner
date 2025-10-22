import {Button} from "@mui/material";
import React, {useState} from "react";
import LoginInput from "../inputs/LoginInput";

export default function PasswordRestoreForm({onSubmit}) {
    const [login, setLogin] = useState("");
    const [loginValid, setLoginValid] = useState(false);

    const submitPressed = () => {
        if (loginValid) {
            onSubmit({login});
        }
    }

    return (
        <div style={{display: 'flex', flexDirection: 'column'}}>
            <LoginInput login={login} onLoginChange={setLogin} onLoginValidChange={setLoginValid}/>
            <br/>
            <Button variant="outlined" disabled={!loginValid} disableElevation onClick={submitPressed}>
                Restore password
            </Button>
        </div>
    )
}