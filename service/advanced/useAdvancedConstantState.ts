import useProxyState from "./useProxyState";

export default function useAdvancedConstantState<T extends {[key: string]: any}>(getInitialState: () => T): T {
  return useProxyState(() => ({
    initialState: getInitialState(),
    forbiddenStateActions: {
      set: true,
      defineProperty: true,
      deleteProperty: true
    }
  }))
}