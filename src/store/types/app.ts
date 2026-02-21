export interface AppState {
  theme: string;
  isLoggedIn: boolean;
  isLoading: boolean;
  isMobileSidebarOpen: boolean;
  activeSidebarItem: SidebarActiveItem | null;
}
export interface SidebarActiveItem {
  key: string;
  route: string;
}
