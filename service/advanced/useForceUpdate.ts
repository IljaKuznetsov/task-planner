import {useRef, useState} from "react";

export default function useForceUpdate() {
  const [trigger, setTrigger] = useState(false)
  const funcRef = useRef(() => setTrigger(!trigger))
  
  funcRef.current = () => setTrigger(!trigger)
  
  return () => funcRef.current()
}