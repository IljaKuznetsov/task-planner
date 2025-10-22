import {Button} from "@mui/material";
import React, {useMemo, useState} from "react";
import PasswordInput from "../inputs/PasswordInput";
import s from '../../styles/common/Table.module.css'

export default function PasswordRestorationForm({onSubmit}) {
    const [password, setPassword] = useState("");
    const [passwordValid, setPasswordValid] = useState(false);
    const [passwordConfirm, setPasswordConfirm] = useState("");

    const passwordsAreEqual = useMemo(() => {
        return password === passwordConfirm;
    }, [password, passwordConfirm]);
    const passwordVerified = useMemo(() => {
        return passwordValid && passwordsAreEqual;
    }, [passwordValid, passwordsAreEqual]);

    const submitPressed = () => {
        if(passwordVerified) {
            onSubmit({newPassword: password});
        }
    }

    return (
        <div style={{display: 'flex', flexDirection: 'column'}}>
            <PasswordInput
              className={s.leftCellContent}
              password={password}
              onPasswordChange={setPassword}
              onPasswordValidChange={setPasswordValid}/>
            <br/>
            <PasswordInput
              className={s.rightCellContent}
              labelText={"Repeat password"}
              password={passwordConfirm}
              onPasswordChange={setPasswordConfirm}/>
            <br/>
            <Button
              variant="outlined"
              disabled={!passwordVerified}
              disableElevation
              onClick={submitPressed}>
                Set new password
            </Button>
        </div>
    )
}