import {
  createContext,
  useCallback,
  useContext,
  useState,
  type PropsWithChildren,
} from "react";

export const gameRecords: GameRecordTTT[] = [];

// Instead of calling this Entry, give it a name that makes sense for YOUR data
// Ex: Pokemon, Car, Review, etc.
export type GameRecordTTT = {
  id: string;
  winner: string;
  user: string;
  game: string;
};



// Everywhere that you see Entry or Entries, replace that with the appropriate 
// word for YOUR data type
type GameRecordTTTContextValue = {
  gameRecord: GameRecordTTT[];
  setRecords: (record: GameRecordTTT) => void;
  setGameRecords: (records: GameRecordTTT[]) => void;
};

const GameRecordTTTContext = createContext<GameRecordTTTContextValue | undefined>(
  undefined,
);

export function GameRecordTTTProvider({ children }: PropsWithChildren) {
  const [gameRecord, setGameRecords] = useState<GameRecordTTT[]>([]);


  const setRecords = useCallback((record: GameRecordTTT) => {
    setGameRecords((prevRecords) => [...prevRecords, record]);
  }, []);


  return (
    <GameRecordTTTContext.Provider value={{ gameRecord, setRecords, setGameRecords}}>
      {children}
    </GameRecordTTTContext.Provider>
  );
}


export function useGameRecordsTTT() {
  const context = useContext(GameRecordTTTContext);

  if (!context) {
    throw new Error("useGameRecordsTTT must be used inside GameRecordTTTProvider");
  }

  return context;
}
