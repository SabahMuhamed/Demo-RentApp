import { createContext, useContext, useState } from "react";

type Role = "landlord" | "tenant" | null;

type AuthContextType = {
  role: Role;
  setRole: (role: Role) => void;
  isLoggedIn: boolean;
  login: () => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType>(
  {} as AuthContextType
);

export function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [role, setRole] = useState<Role>(null);
  const [isLoggedIn, setIsLoggedIn] =
    useState(false);

  function login() {
    setIsLoggedIn(true);
  }

  function logout() {
    setRole(null);
    setIsLoggedIn(false);
  }

  return (
    <AuthContext.Provider
      value={{
        role,
        setRole,
        isLoggedIn,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () =>
  useContext(AuthContext);