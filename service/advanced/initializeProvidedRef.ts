import {MutableRefObject} from "react";

export default function initializeProvidedRef(ref: MutableRefObject<any> | ((refValue: any) => void) | undefined, value: any) {
  if (!ref) {
    return
  }
  
  if (typeof ref === "function") {
    ref(value)
  } else {
    ref.current = value;
  }
}