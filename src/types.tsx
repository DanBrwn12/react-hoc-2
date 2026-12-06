export interface CurrentUser {
  roles: string[];
}

export interface AuthorizationProps {
  currentUser?: CurrentUser | null;
}
