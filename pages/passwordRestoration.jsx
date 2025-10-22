import React, {useRef, useState} from "react";
import s from "../styles/pages/Login.module.scss";
import PageTemplate from "../components/PageTemplate";
import {Auth} from "../libs/auth";
import Router, {useRouter} from "next/router";
import PasswordRestorationForm from "../components/form/PasswordRestorationForm";
import PageCircularLoading from "../components/preloader/PageCircularLoading";
import HeaderContent from "../components/assemblies/HeaderContent";

export default function Registration() {
    const {token, login} = useRouter().query
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const onSubmit = async (passwordRestorationData) => {
        setLoading(true);
        const response = await Auth.restorePassword({
            newPassword: passwordRestorationData.newPassword,
            login,
            token
        });
        setLoading(false);
        if (response.success) {
            await Router.push('/login');
        } else {
            setError(response.message);
        }
    }
    return (
        <PageTemplate title={'Restore password'} headerComponent={HeaderContent}>
            {loading ?
                <PageCircularLoading/>
                :
                <div className={s.parentContainer}>
                    <div className={s.info}>
                        <p>
                            Enter new password
                        </p>
                    </div>

                    <hr/>
                    <div className={s.loginFormContainer}>
                        <PasswordRestorationForm onSubmit={onSubmit}/>
                        {/*TODO: add formated error output  */}
                        <div>{error}</div>
                    </div>
                </div>
            }
        </PageTemplate>
    )
}