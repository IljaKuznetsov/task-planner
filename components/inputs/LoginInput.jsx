import React, {useEffect, useState} from "react";
import {ThemeProvider} from "@emotion/react";
import InputWithTooltip from "./InputWithTooltip";
import {createTheme} from "@mui/material";
import PasswordValidator from "password-validator";
import EmailValidator from "email-validator";

const usernameRequirements = {
    minLength: 4,
    maxLength: 32,
    hasNot: '@'
    // Also no spaces
}

const loginSchema = new PasswordValidator();
loginSchema
    .is().min(usernameRequirements.minLength)
    .is().max(usernameRequirements.maxLength)
    .has().not(usernameRequirements.hasNot)
    .has().not().spaces()


const theme = createTheme({
    palette: {
        green: {
            main: "green"
        }
    }
})

/**
 *
 * @param labelText {String}
 * @param type {String} must be one of [username, usernameOrEmail, email}, default: usernameOrEmail]
 * @param login {String}
 * @param onLoginChange {Function}
 * @param onLoginValidChange {Function}
 * @param style {Object}
 * @param className {String | Object}
 * @returns {JSX.Element}
 * @constructor
 */
export default function LoginInput(
    {
        labelText = "Username or email",
        type = "usernameOrEmail",
        login,
        onLoginChange,
        onLoginValidChange,
        style = {},
        className = ""
    }) {
    const [loginValid, setLoginValid] = useState(false);
    const [hovered, setHovered] = useState(false);

    useEffect(() => {
        const valid = (() => {
            if (type === "username") return loginSchema.validate(login);
            else if (type === "usernameOrEmail") return (login.indexOf('@') !== -1 && EmailValidator.validate(login)) || loginSchema.validate(login);
            else return (login.indexOf('@') !== -1 && EmailValidator.validate(login));
        })();
        if(valid !== loginValid)
        {
            onLoginValidChange(valid);
            setLoginValid(valid);
        }
    }, [login]);

    return (
        <ThemeProvider theme={theme}>
            <InputWithTooltip
                className={className}
                style={style}
                tooltipText={`Username must be at least ${usernameRequirements.minLength} and not more than ${usernameRequirements.maxLength}` +
                ` characters long, must have no spaces and '@' symbols.\nEmail must follow standard email pattern.`}
                labelValue={labelText}
                onMouseEnter={() => {setHovered(true)}}
                onMouseLeave={() => {setHovered(false)}}
                onChange={(e) => {onLoginChange(e.target.value)}}
                tooltipVisible={!loginValid && hovered}
                value={login}
                type={"email"}
                inputFormColor={loginValid ? "green" : "warning"}/>
        </ThemeProvider>
    )
}
