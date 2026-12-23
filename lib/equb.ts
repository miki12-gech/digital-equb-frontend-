export interface Person {
  id: number;
  firstName: string;
  lastName: string;
}

export interface Group {
  id: number;
  name: string;
  description?: string;
  amountPerRound: number;
  currentRound: number;
  equbType: "DAILY" | "WEEKLY" | "MONTHLY";
  status: "PENDING" | "OPEN" | "ACTIVE" | "COMPLETED";
  maxMembers: number;
  createdBy?: Person;
}

export interface Details {
  groupInfo: Group;
  members: { id: number; user: Person; hasWon: boolean }[];
  history: { id: number; roundNumber: number; winner: Person }[];
  hasPaidNextRound: boolean;
}
