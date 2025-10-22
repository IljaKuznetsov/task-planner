import React, { useState } from "react";
import s from "../styles/pages/Login.module.scss"
import PageTemplate from "../components/PageTemplate";
import LoginForm from "../components/form/LoginForm";
import Router from "next/router";
import { Auth, LoginRequest, LoginRequestResponse } from "@/libs/auth";
import { NextPage } from "next";
import PageCircularLoading from '@/components/preloader/PageCircularLoading';
import {Button} from "@mui/material";
import AppStorage from "@/libs/localStorage/AppStorage";
import HeaderContent from "@/components/assemblies/HeaderContent";

function rememberUserData(loginRequestData: LoginRequest) {
    if (!loginRequestData.rememberMe) {
        return
    }
    AppStorage.AuthStorage.lastLoggedRememberedUserLogin = loginRequestData.login
}

const Login: NextPage = () => {
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>('');

    const onSubmit = async (loginRequestData: LoginRequest) => {
        setLoading(true);
        const response: LoginRequestResponse = await Auth.login(loginRequestData);
        setLoading(false);
        if (response.success) {
            rememberUserData(loginRequestData)
            await Router.push('/');
        } else {
            setError(response.message || '');
        }
    }

    return (
        <PageTemplate title={'Login'} headerComponent={HeaderContent}>
            {loading ?
              <PageCircularLoading />
              :
              <div className={s.parentContainer}>
                  <div className={s.info}>
                      <p>
                          You must be authorized to use this application
                      </p>
                  </div>

                  <hr/>
                  <div className={s.loginFormContainer}>
                      <LoginForm onSubmit={onSubmit}/>
                      {/*TODO: add formated error output  */}
                      <div style={{color: "red"}}>{error}</div>
                  </div>
                  <br/>
                  <p>
                      Don't have an account yet?
                  </p>
                  <Button variant={"outlined"} onClick={() => Router.push("/registration")}>
                      Register
                  </Button>
              </div>
            }
        </PageTemplate>
    )
}

export default Login;
