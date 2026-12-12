//used chat and the class template to make this: https://chatgpt.com/share/6acaeb40-1610-83ea-b593-e2f3c3ca2f25
import {
    createContext,
    useContext,
    useState,
    type PropsWithChildren
} from "react";

// Everywhere that you see Entry or Entries, replace that with the appropriate 
// word for YOUR data type

type SelectedContextType = {
  selectState: boolean;
  setSelectState: (state: boolean) => void;
};

const SelectedContext = createContext<SelectedContextType | undefined>(
  undefined,
);

export function SelectedProvider({ children }: PropsWithChildren) {
  const [selectState, setSelectState] = useState<boolean>(false);

  return (
    <SelectedContext.Provider value={{ selectState, setSelectState }}>
      {children}
    </SelectedContext.Provider>
  );
}


export function useSelectedState() {
  const context = useContext(SelectedContext);

  if (!context) {
    throw new Error("useEntries must be used inside EntriesProvider");
  }

  return context;
}


