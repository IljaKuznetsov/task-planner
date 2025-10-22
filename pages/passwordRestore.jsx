import React, {useEffect, useState} from "react";
import s from "../styles/pages/Login.module.scss";
import PageTemplate from "../components/PageTemplate";
import {Auth} from "../libs/auth";
import PasswordRestoreForm from "../components/form/PasswordRestoreForm";
import asyncTimeout from "../service/asyncTimeout";
import Router from "next/router";
import PageCircularLoading from "../components/preloader/PageCircularLoading";
import HeaderContent from "../components/assemblies/HeaderContent";

export default function PasswordRestore() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [counter, setCounter] = useState(10);
    const [showFakeRestorationText, setShowFakeRestorationText] = useState(false)
    const [login, setLogin] = useState(null)

    const onSubmit = async (passwordRestorationData) => {
        /*setLoading(true);
        const response = await Auth.requestPasswordRestoration(passwordRestorationData);
        setLoading(false);
        if (response.success) {
            // Go to password restoration page
            //await Router.push('/passwordRestore');
        } else {
            setError(response.message);
        }*/
        setLogin(passwordRestorationData.login)
        setLoading(true)
        await asyncTimeout(1000)
        setLoading(false)
        setShowFakeRestorationText(true)
    }

    useEffect( () => {
        if (!showFakeRestorationText) {
            return
        }

        if (counter > 0) {
            setTimeout(() => setCounter(counter - 1), 1000)
            return
        }

        Router.push({
            pathname: '/passwordRestoration',
            query: {
                token: 'pseudo-token',
                login
            }
        });
    }, [showFakeRestorationText, counter])

    return (
        <PageTemplate title={'Restore password'} headerComponent={HeaderContent}>
            {loading ?
                <PageCircularLoading/>
                :
                <div className={s.parentContainer}>
                    <div className={s.info}>
                        <p>
                            Email with password restoration link will be sent on this email or email linked to account with this nickname.
                        </p>
                    </div>

                    <hr/>
                    <div className={s.loginFormContainer}>
                        {showFakeRestorationText ? (
                            <p>
                                At this moment, theoretically, an email should have been sent to the account's email address.
                                However, since this is mostly a demo version, such functionality is not available.
                                Therefore, let's assume that you have received an email in your mailbox.
                                You will be redirected to the password recovery page in <strong>{counter}</strong> seconds.
                            </p>
                        ) : <PasswordRestoreForm onSubmit={onSubmit}/>}
                        {/*TODO: add formated error output  */}
                        <div>{error}</div>
                    </div>
                </div>
            }
        </PageTemplate>
    )
}