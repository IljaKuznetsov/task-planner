import {Button, TextField} from "@mui/material";
import React, {useMemo, useState} from "react";
import LoginInput from "../inputs/LoginInput";
import PasswordInput from "../inputs/PasswordInput";
import InputWithTooltip from "../inputs/InputWithTooltip";
import DateFormat from 'dateformat'
import s from '../../styles/common/Table.module.css'

const nameMinLength = 1;
const nameMaxLength = 48;
const nameRequirementsText = `Name must be more than ${nameMinLength} and less or equal ${nameMaxLength} symbols long.`;

export default function RegistrationForm({onSubmit}) {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [firstNameInputHovered, setFirstNameInputHovered] = useState(false);
    const [lastNameInputHovered, setLastNameInputHovered] = useState(false);
    const [username, setUsername] = useState("");
    const [usernameValid, setUsernameValid] = useState(false);
    const [email, setEmail] = useState("");
    const [emailValid, setEmailValid] = useState(false);
    const [password, setPassword] = useState("");
    const [passwordValid, setPasswordValid] = useState(false);
    const [passwordConfirm, setPasswordConfirm] = useState("");
    const [birthday, setBirthday] = React.useState(DateFormat(Date.now(), 'yyyy-mm-dd'));

    const passwordsAreEqual = useMemo(() => {
        return password === passwordConfirm;
    }, [password, passwordConfirm]);

    const submitPressed = () => {
        if(usernameValid && emailValid && passwordVerified) {
            onSubmit({firstName, lastName, birthday, username, email, password, confirmPassword: passwordConfirm});
        }
    }
    const passwordVerified = useMemo(() => {
        return passwordValid && passwordsAreEqual;
    }, [passwordValid, passwordsAreEqual]);
    const loginVerified = useMemo(() => {
        return usernameValid && emailValid;
    }, [usernameValid, emailValid]);
    const nameVerified = useMemo(() => {
        return nameValid(firstName) && nameValid(lastName)
    }, [firstName, lastName]);
    const birthdayOkay = useMemo(() => {
        return Date.parse(birthday) < Date.now();
    }, [birthday]);
    function nameValid(name) {
        return name.length <= nameMaxLength && name.length > nameMinLength;
    }

    const registerButtonText = useMemo(() => {
        if(!birthdayOkay) {
            return "BIRTHDAY DATE IS NOT CORRECT"
        }
        if(!passwordVerified) {
           return "PASSWORD MUST BE SAME";
        }
        if(!loginVerified) {
           return "USERNAME OR EMAIL IS WRONG";
        }
        if(!nameVerified) {
           return "NAME IS TOO LONG OR TOO SHORT";
        }
        return "REGISTER";
    }, [passwordVerified, loginVerified, nameVerified, birthdayOkay]);

    return (
        <div style={{display: 'flex', flexDirection: 'column'}}>
            <InputWithTooltip
                className={s.leftCellContent}
                tooltipText={nameRequirementsText}
                labelValue={"First name"}
                onMouseEnter={() => {setFirstNameInputHovered(true)}}
                onMouseLeave={() => {setFirstNameInputHovered(false)}}
                onChange={(e) => {setFirstName(e.target.value)}}
                tooltipVisible={!nameValid(firstName) && firstNameInputHovered}
                value={firstName}
                type={"text"}/>
            <br/>
            <InputWithTooltip
                className={s.rightCellContent}
                tooltipText={nameRequirementsText}
                labelValue={"Last name"}
                onMouseEnter={() => {setLastNameInputHovered(true)}}
                onMouseLeave={() => {setLastNameInputHovered(false)}}
                onChange={(e) => {setLastName(e.target.value)}}
                tooltipVisible={!nameValid(lastName) && lastNameInputHovered}
                value={lastName}
                type={"text"}/>
            <br/>
            <div className={s.divTable}>
                <div className={s.divTableBody}>
                    <div className={s.divTableRow}>
                        <div className={s.divTableCell}>
                            <LoginInput
                              className={s.leftCellContent}
                              labelText={"Username"}
                              type={"username"}
                              login={username}
                              onLoginChange={setUsername}
                              onLoginValidChange={setUsernameValid}/>
                        </div>
                        <div className={s.divTableCell}>
                            <LoginInput
                              className={s.rightCellContent}
                              labelText={"Email"}
                              type={"email"}
                              login={email}
                              onLoginChange={setEmail}
                              onLoginValidChange={setEmailValid}/>
                        </div>
                    </div>
                    <br/>
                    <div className={s.divTableRow}>
                        <div className={s.divTableCell}>
                            <PasswordInput
                              className={s.leftCellContent}
                              password={password}
                              onPasswordChange={setPassword}
                              onPasswordValidChange={setPasswordValid}/>
                        </div>
                        <div className={s.divTableCell}>
                            <PasswordInput
                              className={s.rightCellContent}
                              labelText={"Repeat password"}
                              password={passwordConfirm}
                              onPasswordChange={setPasswordConfirm}/>
                        </div>
                    </div>
                    <br/>
                    <div className={s.divTableRow}>
                        <div className={s.divTableCell}>
                            <TextField
                                id="date"
                                label="Birthday"
                                type="date"
                                value={birthday}
                                onChange={(e) => setBirthday(e.target.value)}
                                sx={{ width: '100%' }}
                                InputLabelProps={{
                                    shrink: true,
                                }}
                            />
                        </div>
                    </div>
                </div>
            </div>
            <br/>

            <Button
              variant="outlined"
              disabled={!(loginVerified && passwordVerified && nameVerified)}
              disableElevation
              onClick={submitPressed}>
                {registerButtonText}
            </Button>
        </div>
    )
}