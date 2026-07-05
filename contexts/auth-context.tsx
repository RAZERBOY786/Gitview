import { createContext, useContext, useState, ReactNode } from 'react';

type AuthContextType = {
  username: string | null;
  signIn: (user: string) => void;
  signOut: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [username, setUsername] = useState<string | null>(null);

  return (
    <AuthContext.Provider
      value={{
        username,
        signIn: setUsername,
        signOut: () => setUsername(null),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
