import { createContext, Dispatch, PropsWithChildren, useContext, useMemo, useReducer } from 'react';
import type { Project } from '@/api/projects';

type AppState = {
  sidebarOpen: boolean;
  projects: Project[];
};

type ToggleSidebarAction = { type: 'toggle_sidebar' };
type SetProjectsAction = { type: 'set_projects'; payload: Project[] };
type UpdateProjectStatusAction = {
  type: 'update_project_status';
  payload: { id: string; status: Project['status'] };
};

type AppAction =
  | ToggleSidebarAction
  | SetProjectsAction
  | UpdateProjectStatusAction
  | { type: 'set_sidebar'; payload: boolean };

type AppStateContextValue = {
  state: AppState;
  dispatch: Dispatch<AppAction>;
};

const initialState: AppState = {
  sidebarOpen: true,
  projects: []
};

function appStateReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'toggle_sidebar':
      return { ...state, sidebarOpen: !state.sidebarOpen };
    case 'set_sidebar':
      return { ...state, sidebarOpen: action.payload };
    case 'set_projects':
      return { ...state, projects: action.payload };
    case 'update_project_status':
      return {
        ...state,
        projects: state.projects.map((p) =>
          p.id === action.payload.id ? { ...p, status: action.payload.status } : p
        )
      };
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
  // console.log(context);
  if (!context) {
    throw new Error('useAppState must be used within AppStateProvider');
  }
  return context;
}
