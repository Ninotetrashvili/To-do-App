// export type PriorityType = "Low" | "Medium" | "High";

// export type TodoType = {
//   id: string;
//   text: string;
//   completed: boolean;
//   timestamp: number;
//   priority?: PriorityType;
// };
export type PriorityType = "Low" | "Medium" | "High";
export type TodoType = {
  id: string;
  text: string;
  completed: boolean;
  timestamp: number;
  priority: PriorityType;
};
