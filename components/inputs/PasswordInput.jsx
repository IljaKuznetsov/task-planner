import React, {useEffect, useState} from "react";
import {ThemeProvider} from "@emotion/react";
import InputWithTooltip from "./InputWithTooltip";
import PasswordValidator from 'password-validator';
import {createTheme} from "@mui/material";

const passwordRequirements = {
    minLength: 8,
        maxLength: 24,
        // Has uppercase
        // Has lowercase,
        hasDigits: 1
    // Has no spaces
}

const passwordSchema = new PasswordValidator();
passwordSchema
    .is().min(passwordRequirements.minLength)
    .is().max(passwordRequirements.maxLength)
    .has().uppercase()
    .has().lowercase()
    .has().digits(passwordRequirements.hasDigits)
    .has().not().spaces()

const theme = createTheme({
    palette: {
        green: {
            main: "green"
        }
    }
})

export default function PasswordInput(
    {
        labelText = "Password",
        password, onPasswordChange = () => {},
        onPasswordValidChange = () => {},
        style = {},
        className = ''
    })
{
    const [passwordValid, setPasswordValid] = useState(false);
    const [hovered, setHovered] = useState(false);
    useEffect(() => {
        const valid = passwordSchema.validate(password);
        if(valid !== passwordValid)
        {
            onPasswordValidChange(valid);
            setPasswordValid(valid);
        }
    }, [password]);

    return (
        <ThemeProvider theme={theme}>
            <InputWithTooltip
                className={className}
                tooltipText={`Password must be at least ${passwordRequirements.minLength} and not more than ${passwordRequirements.maxLength}` +
                ` characters long, must have no spaces, have at least one uppercase, one lowercase and one digit inside.`}
                labelValue={labelText}
                tooltipVisible={!passwordValid && hovered}
                value={password}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                onChange={(e) => onPasswordChange(e.target.value)}
                type={"password"}
                inputFormColor={passwordValid ? "green" : "warning"}/>
        </ThemeProvider>
    )
}