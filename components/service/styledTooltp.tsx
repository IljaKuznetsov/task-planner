import {Tooltip} from "@mui/material";

export default function StyledTooltip({children, title, className = undefined, placement = 'top', interactive = false}: {
  children: any,
  title: string | null,
  className?: string
  placement?:'bottom-end'
    | 'bottom-start'
    | 'bottom'
    | 'left-end'
    | 'left-start'
    | 'left'
    | 'right-end'
    | 'right-start'
    | 'right'
    | 'top-end'
    | 'top-start'
    | 'top',
  interactive?: boolean
}) {
  return (
    <Tooltip title={
      title ? (
        <span style={{fontSize: "1.4em"}}>
          {title}
        </span>
      ) : null
    } placement={placement}
      className={className}
      disableInteractive={!interactive}
    >
      {children}
    </Tooltip>
  )
}