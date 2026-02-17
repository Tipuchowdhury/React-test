import { createContext, Dispatch, PropsWithChildren, useContext, useMemo, useReducer } from "react";

type AppState = {
  sidebarOpen: boolean;
};

type AppAction = { type: "toggle_sidebar" } | { type: "set_sidebar"; payload: boolean };

type AppStateContextValue = {
  state: AppState;
  dispatch: Dispatch<AppAction>;
};

const initialState: AppState = {
  sidebarOpen: true
};

function appStateReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "toggle_sidebar":
      return { ...state, sidebarOpen: !state.sidebarOpen };
    case "set_sidebar":
      return { ...state, sidebarOpen: action.payload };
    default:
      return state;
  }
}

const AppStateContext = createContext<AppStateContextValue | undefined>(undefined);

export function AppStateProvider({ children }: PropsWithChildren) {
  const [state, dispatch] = useReducer(appStateReducer, initialState);
  const value = useMemo(() => ({ state, dispatch }), [state]);

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState(): AppStateContextValue {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error("useAppState must be used within AppStateProvider");
  }
  return context;
}
