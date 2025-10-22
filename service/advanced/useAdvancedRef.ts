import useProxyState from "./useProxyState";

/**
 * Works like Vue data storage. Does not force component to update when any property changed
 * @param getInitialState
 */
export default function useAdvancedRef<T extends {[key: string]: Element}>(getInitialState: () => T): T {
  return useProxyState(() => ({
    initialState: getInitialState()
  }))
}