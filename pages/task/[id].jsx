import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import PageTemplate from '../../components/PageTemplate';
import s from '../../styles/pages/Login.module.scss';
import { TaskClient } from '../../libs/task/api/client/TaskClient';

const Task = () => {
  const [loading, setLoading] = useState(false);
  const [task, setTask] = useState(undefined);
  const [error, setError] = useState(undefined);
  const router = useRouter();
  useEffect(() => {
    setLoading(true);
    if (router.isReady) {
      setTask(undefined);
      setError(undefined);

      TaskClient.find(
        router.query.id,
        task => {
            setTask(task);
            setLoading(false);
        },
        err => {
          setError(err);
          setLoading(false);
        }
      );
    }
  }, [router.isReady]);
  return (
    <PageTemplate title={'User Info'}>
      {loading && <div><img src="/spinner2.gif"/> </div>}

      { !!task &&
        <div className={s.parentContainer}>
          <div className={s.info}>
            <p>id: {task.id}</p>
            <p>title: {task.title}</p>
            <p>description: {task.description}</p>
            <p>type: {task.type}</p>
            <p>type: {task.status}</p>
            <p>start: {task.start}</p>
            <p>end: {task.end}</p>
          </div>
        </div>
      }
      {!!error &&
        <>{error.message}</>
      }
    </PageTemplate>
  )
}

export default Task;
