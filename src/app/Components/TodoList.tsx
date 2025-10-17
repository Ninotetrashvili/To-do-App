"use client";

import { Reorder, AnimatePresence } from "framer-motion";
import { TodoType } from "./types";
import TodoItem from "./TodoItem";

type TodoListProps = {
  todos: TodoType[];
  toggleComplete: (id: string) => void;
  deleteTodo: (id: string) => void;
  reorderTodos: (newTodos: TodoType[]) => void;
  updateTodo: (id: string, newText: string) => void;
};

export default function TodoList({
  todos,
  toggleComplete,
  deleteTodo,
  reorderTodos,
  updateTodo,
}: TodoListProps) {
  return (
    <Reorder.Group
      axis="y"
      values={todos}
      onReorder={reorderTodos}
      role="list"
      className="space-y-3"
    >
      <AnimatePresence>
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            toggleComplete={toggleComplete}
            deleteTodo={deleteTodo}
            updateTodo={updateTodo}
          />
        ))}
      </AnimatePresence>
    </Reorder.Group>
  );
}

// "use client";

// import { Reorder, AnimatePresence } from "framer-motion";
// import { TodoType } from "./types";

// type TodoListProps = {
//   todos: TodoType[];
//   toggleComplete: (id: string) => void;
//   deleteTodo: (id: string) => void;
//   reorderTodos: (newTodos: TodoType[]) => void;
// };

// export default function TodoList({
//   todos,
//   toggleComplete,
//   deleteTodo,
//   reorderTodos,
// }: TodoListProps) {
//   const getPriorityColor = (priority?: "Low" | "Medium" | "High") => {
//     switch (priority) {
//       case "High":
//         return "bg-red-500";
//       case "Medium":
//         return "bg-yellow-400";
//       case "Low":
//         return "bg-green-500";
//       default:
//         return "bg-gray-300";
//     }
//   };

//   return (
//     <Reorder.Group
//       axis="y"
//       values={todos}
//       onReorder={reorderTodos}
//       className="space-y-3"
//     >
//       <AnimatePresence>
//         {todos.map((todo) => (
//           <Reorder.Item
//             key={todo.id}
//             value={todo}
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -20 }}
//             whileDrag={{ scale: 1.05, boxShadow: "0 5px 15px rgba(0,0,0,0.3)" }}
//             className="flex items-center justify-between p-3 bg-white dark:bg-gray-700 rounded-lg shadow hover:shadow-lg transition-shadow"
//           >
//             <div className="flex items-center space-x-3">
//               <input
//                 type="checkbox"
//                 checked={todo.completed}
//                 onChange={() => toggleComplete(todo.id)}
//                 className="w-5 h-5"
//               />
//               <span
//                 className={`font-medium ${
//                   todo.completed ? "line-through text-gray-400" : ""
//                 }`}
//               >
//                 {todo.text}
//               </span>
//               {todo.priority && (
//                 <span
//                   className={`${getPriorityColor(
//                     todo.priority
//                   )} text-white px-2 py-0.5 rounded-full text-xs font-semibold`}
//                 >
//                   {todo.priority}
//                 </span>
//               )}
//             </div>
//             <button
//               onClick={() => deleteTodo(todo.id)}
//               className="text-red-500 hover:text-red-700 font-bold transition-colors"
//             >
//               ×
//             </button>
//           </Reorder.Item>
//         ))}
//       </AnimatePresence>
//     </Reorder.Group>
//   );
// }
