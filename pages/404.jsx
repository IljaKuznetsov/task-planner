import PageTemplate from "../components/PageTemplate";
import s from "../styles/pages/404.module.scss"
import {useEffect, useState} from "react";
import Router from "next/router";
import {debounce} from "@mui/material";

export default function ErrorPage() {
    const [counter, setCounter] = useState(15);
    const counterDebounce = debounce(() => setCounter(counter - 1), 1000);

    useEffect(() => {
        if(counter === 0) Router.push('/');
        else counterDebounce();
    }, [counter])

    return (
        <PageTemplate title={"404"}>
            <div className={s.pageBackground}>
                <div className={s.errorContainer}>
                    <p className={s.errorText}>Unfortunately, requested page doesn't exist. You will be redirected to main page in {counter} seconds</p>
                </div>
            </div>
        </PageTemplate>
    )
}