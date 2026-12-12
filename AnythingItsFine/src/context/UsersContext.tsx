{
  /* Everything in this file was learnt from this doc in schoology:
   https://docs.google.com/document/d/1lfMIr0YcjwTdNxrW2KgM9l8PeeGNIkXr7WqgG2RaA14/edit?tab=t.0 
   Basically, learnt how to make an array of users accessable from anywhere in the project */
}

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type PropsWithChildren,
} from "react";

export type User = {
  username: string;
  password: string;
};

type UserContextValue = {
  users: User[];
  addUser: (user: User) => void;
};

const UsersContext = createContext<UserContextValue | undefined>(undefined);

export function UsersProvider({ children }: PropsWithChildren) {
  const [users, setUsers] = useState<User[]>([]);

  const addUser = useCallback((user: User) => {
    setUsers((currentUsers) => [...currentUsers, user]);
  }, []);

  return (
    <UsersContext.Provider value={{ users, addUser }}>
      {children}
    </UsersContext.Provider>
  );
}

export function useUsers() {
  const context = useContext(UsersContext);

  if (!context) {
    throw new Error("useUsers must be used inside UsersProvider");
  }

  return context;
}
