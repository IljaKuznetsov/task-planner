import {FormControl, Input, InputLabel, Tooltip} from "@mui/material";
import React from "react";
import StyledTooltip from "@/components/service/styledTooltp";

/**
 *
 * @param value
 * @param labelValue
 * @param tooltipVisible
 * @param tooltipText
 * @param inputFormColor
 * @param onMouseEnter
 * @param onMouseLeave
 * @param onChange
 * @param type password / email
 * @param style
 * @param className
 * @returns {JSX.Element}
 * @constructor
 */
export default function InputWithTooltip({
    value,
    labelValue = "",
    tooltipVisible = false,
    tooltipText = "",
    inputFormColor = "primary",
    onMouseEnter = () => {
    },
    onMouseLeave = () => {
    },
    onChange = null,
    type = "password",
    style = {},
    className = ''
 }) {
    return (
        <StyledTooltip
            style={style}
            className={className}
            title={tooltipText}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            placement={"right"}
            disableFocusListener
            disableHoverListener
            disableTouchListener
            arrow
            open={tooltipVisible}>
            <FormControl color={inputFormColor}>
                <InputLabel>{labelValue}</InputLabel>
                <Input value={value}
                       type={type}
                       onChange={onChange}/>
            </FormControl>
        </StyledTooltip>
    )
}
