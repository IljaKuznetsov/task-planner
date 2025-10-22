import s from "../../styles/pages/Topbar.module.scss";
import Router from "next/router";
import EventNoteIcon from '@mui/icons-material/EventNote';
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import ViewWeekIcon from '@mui/icons-material/ViewWeek';
import LogoutIcon from '@mui/icons-material/Logout';
import ChecklistIcon from '@mui/icons-material/Checklist';
import {Button, IconButton} from "@mui/material";
import {UserStorage} from "@/libs/user/storage";
import LoginIcon from "@mui/icons-material/Login";
import StyledTooltip from "@/components/service/styledTooltp";

export default function HeaderContent() {
    return (
        <div className={s.header}>
            <div>
                <Button variant={"contained"}
                        disableElevation
                        className={s.logo}
                        onClick={() => Router.push("/")}>
                    <EventNoteIcon/>
                    <span>Task planner</span>
                </Button>
            </div>
            {
                !UserStorage.empty() ? (
                    <div className={s.pages}>
                      <StyledTooltip title={"Global tasks"}>
                        <IconButton color={"primary"} onClick={() => Router.push("/tasks/treetask")}>
                            <AccountTreeIcon/>
                        </IconButton>
                      </StyledTooltip>
                      <StyledTooltip title={"Checklist"}>
                        <IconButton color={"primary"} onClick={() => Router.push("/tasks/checklist")}>
                            <ChecklistIcon/>
                        </IconButton>
                      </StyledTooltip>
                      <StyledTooltip title={"Timetable"}>
                        <IconButton color={"primary"} onClick={() => Router.push("/tasks/timetable")}>
                            <ViewWeekIcon/>
                        </IconButton>
                      </StyledTooltip>
                    </div>
                ) : null
            }
            <div className={s.end}>
                {UserStorage.empty() ? (
                    <StyledTooltip title={"Log in"}>
                      <IconButton color={"primary"} onClick={() => Router.push("/login")}>
                        <LoginIcon/>
                      </IconButton>
                    </StyledTooltip>
                ) : (
                  <StyledTooltip title={"Log out"}>
                    <IconButton color={"primary"} onClick={() => {
                        UserStorage.clear()
                        Router.push("/")
                    }}>
                        <LogoutIcon/>
                    </IconButton>
                  </StyledTooltip>
                )}
            </div>
        </div>
    )
}