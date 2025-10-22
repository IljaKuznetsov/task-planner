import PageTemplate from "../components/PageTemplate";
import styles from '../styles/pages/Home.module.css'
import HeaderContent from "../components/assemblies/HeaderContent";
import Link from "next/link";
import {UserStorage} from "@/libs/user/storage"

export default function Home() {
  return (
    <PageTemplate title={"Task planner"} headerComponent={HeaderContent}>
      <div className={styles.container}>
        <main className={styles.main}>
          <h1 className={styles.title}>
            Welcome to <span>Task Planner</span>
          </h1>
  
          {
            UserStorage.empty() ? (
              <p className={styles.description}>
                Get started by <Link href={"/registration"}>registering a new account</Link><br/>
                or just <Link href={"/login"}>log into existing account</Link>
              </p>
            ) : null
          }
          
          {
            !UserStorage.empty() ? (
              <>
                <div className={styles.description}>
                  Maybe you would want to create a new:
                  <ul className={styles.list}>
                    <li>
                      <Link href={"/tasks/treetask"}>Global task</Link>
                    </li>
                    <li>
                        <Link href={"/tasks/checklist"}>Checklist task</Link>
                    </li>
                    <li>
                      <Link href={"/tasks/timetable"}>Schedule task</Link>
                    </li>
                  </ul>
                </div>
              </>
            ) : null
          }
        </main>
      </div>
      </PageTemplate>
  )
}
