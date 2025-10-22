import useForceUpdate from "./useForceUpdate";
import {useMemo} from "react";

type ComponentRenderTriggerConditions = {
  get?: boolean,
  set?: boolean,
  deleteProperty?: boolean,
  defineProperty?: boolean
}

type ForbiddenStateActions = {
  set?: boolean,
  deleteProperty?: boolean,
  defineProperty?: boolean
}

export default function useProxyState<T extends {[key: string | symbol]: any}>(setup: () => ({
  initialState: T,
  componentUpdateConditions?: ComponentRenderTriggerConditions,
  forbiddenStateActions?: ForbiddenStateActions
  })
): T {
  const forceUpdate = useForceUpdate()
  
  return useMemo(() => {
    const {initialState: state, forbiddenStateActions, componentUpdateConditions} = setup()
    
    return new Proxy(state, {
      get(target: T, key: string | symbol): any {
        if (componentUpdateConditions?.get) {
          forceUpdate()
        }
        
        return target[key]
      },
      set(target: T, key: string | symbol, newValue: any): boolean {
        if (forbiddenStateActions?.set) {
          return false
        }
        if (componentUpdateConditions?.set) {
          forceUpdate()
        }
        
        // @ts-ignore
        target[key] = newValue
        return true
      },
      deleteProperty(target: T, key: string | symbol): boolean {
        if (typeof target[key] === "undefined" || forbiddenStateActions?.deleteProperty) {
          return false
        }
        if (componentUpdateConditions?.deleteProperty) {
          forceUpdate()
        }
        
        delete target[key]
        return true
      },
      defineProperty(target: T, key: string | symbol, attributes: PropertyDescriptor): boolean {
        if (forbiddenStateActions?.defineProperty) {
          return false
        }
        
        try {
          Object.defineProperty(target, key, attributes)
          if (componentUpdateConditions?.defineProperty) {
            forceUpdate()
          }
          return true
        } catch {
          return false
        }
      },
    })
  }, [])
}