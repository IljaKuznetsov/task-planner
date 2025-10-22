import React, {useState} from "react";
import s from "../styles/pages/Login.module.scss";
import PageTemplate from "../components/PageTemplate";
import Router from "next/router";
import RegistrationForm from "../components/form/RegistrationForm";
import {Registration as Reg} from "../libs/register";
import PageCircularLoading from "../components/preloader/PageCircularLoading";
import HeaderContent from "../components/assemblies/HeaderContent";

export default function Registration() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const onSubmit = async (registrationRequestData) => {
        setLoading(true);
        const response = await Reg.tryRegister(registrationRequestData);
        setLoading(false);
        if (response.success) {
            await Router.push('/login');
        } else {
            setError(response.message);
        }
    }
    return (
        <PageTemplate title={'Registration'} headerComponent={HeaderContent}>
            {loading ? (
                <PageCircularLoading/>
                ) : (
                <div className={s.parentContainer}>
                    <div className={s.info}>
                        <p>
                            Registration
                        </p>
                    </div>

                    <hr/>
                    <div className={s.loginFormContainer}>
                        <RegistrationForm onSubmit={onSubmit}/>
                        {/*TODO: add formated error output  */}
                        <p style={{color: "red"}}>{error}</p>
                    </div>
                </div>
                )
            }
        </PageTemplate>
    )
}