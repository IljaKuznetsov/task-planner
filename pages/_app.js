import '../styles/globals.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { UserStorage } from '../libs/user/storage';
import { JwtUtils } from '../libs/jwt';
import PageCircularLoading from '../components/preloader/PageCircularLoading';
import 'react-notifications/lib/notifications.css';
import NotificationContainer from "react-notifications/lib/NotificationContainer";
import {locale} from "devextreme/localization"

// DevExtreme
import "@/styles/pages/Timetable.css"
import 'devextreme/dist/css/dx.light.css';

function App({ Component, pageProps }) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    // run auth check on initial load
    authCheck(router.asPath);
    // set authorized to false to hide page content while changing routes
    const hideContent = () => setAuthorized(false);
    router.events.on('routeChangeStart', hideContent);

    // run auth check on route change
    router.events.on('routeChangeComplete', authCheck)

    // unsubscribe from events in useEffect return function
    return () => {
      router.events.off('routeChangeStart', hideContent);
      router.events.off('routeChangeComplete', authCheck);
    }
  }, [router.events]);
  
  useEffect(() => {
    document.body.classList.add('dx-viewport')
    return () => document.body.classList.remove('dx-viewport')
  }, [])

  useEffect(() => {
    locale('en-GB')
  }, [])
  
  function authCheck(url) {
    // redirect to login page if accessing a private page and not logged in
    const publicPaths = [
      '/login',
      '/registration',
      '/404',
      '/',
      '/passwordRestoration',
      '/passwordRestore'
    ];
    const path = url.split('?')[0];
    if ((UserStorage.empty() && !publicPaths.includes(path)) || JwtUtils.valid(UserStorage.get().token)) {
      setAuthorized(false);
      UserStorage.clear();
      router.push({
        pathname: '/login'
      });
    } else {
      setAuthorized(true);
    }
  }

  return (
    <>
      <NotificationContainer/>
      {!authorized ? <PageCircularLoading /> : <Component {...pageProps} />}
    </>
  )
}


export default App
