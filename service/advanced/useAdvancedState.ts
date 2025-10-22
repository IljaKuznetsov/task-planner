import useProxyState from "./useProxyState";

/**
 * Works like Vue data storage. When any property value is changed, forces component to update
 * @param getInitialState
 */
export default function useAdvancedState<T extends {[key: string]: any}>(getInitialState: () => T): T {
  return useProxyState(() => ({
    initialState: getInitialState(),
    componentUpdateConditions: {
      set: true,
      deleteProperty: true,
      defineProperty: true
    },
  }))
}