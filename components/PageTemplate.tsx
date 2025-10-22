import Head from "next/head";

export default function PageTemplate (
  {
    children,
    title = 'Task planner',
    iconPath = "/calendar.png",
    headerComponent = () => null
  } : {
    children: any,
    title?: string,
    iconPath?: string,
    headerComponent?: () => JSX.Element | null
  }
) {
  return (
    <div style={{
      width: "100%",
      height: "100%",
      position: "fixed",
      display: "flex",
      flexFlow: "column",
      overflow: "auto"
    }}>
      <Head>
        <title>
          {title}
        </title>
        <link rel="icon" href={iconPath} />
      </Head>
      {headerComponent()}
      <div style={{
        flexGrow: 1,
        overflow: "auto",
        display: "flex",
        flexDirection: "column"
      }}>
        {children}
      </div>
    </div>
  )
}