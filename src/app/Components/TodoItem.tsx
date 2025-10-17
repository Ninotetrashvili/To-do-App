"use client";
import { Reorder, motion } from "framer-motion";
import { TodoType } from "./types";
import { useState, useRef, useEffect } from "react";

type TodoItemProps = {
  todo: TodoType;
  toggleComplete: (id: string) => void;
  deleteTodo: (id: string) => void;
  updateTodo: (id: string, newText: string) => void;
};

export default function TodoItem({
  todo,
  toggleComplete,
  deleteTodo,
  updateTodo,
}: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isEditing) {
      setEditText(todo.text);
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [isEditing, todo.text]);

  const saveEdit = () => {
    const trimmed = editText.trim();
    if (!trimmed) {
      setIsEditing(false);
      setEditText(todo.text);
      return;
    }
    if (trimmed !== todo.text) updateTodo(todo.id, trimmed);
    setIsEditing(false);
  };

  const cancelEdit = () => {
    setIsEditing(false);
    setEditText(todo.text);
  };

  // Format date nicely
  const formattedDate = new Date(todo.timestamp).toLocaleString("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <Reorder.Item
      value={todo}
      id={todo.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileDrag={{ scale: 1.03, boxShadow: "0 6px 18px rgba(0,0,0,0.18)" }}
      className="flex items-start justify-between p-3 bg-white dark:bg-gray-700 rounded-lg shadow hover:shadow-lg transition-shadow"
    >
      <div className="flex items-start space-x-3 w-full">
        <motion.input
          whileTap={{ scale: 0.9 }}
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleComplete(todo.id)}
          className="w-5 h-5 cursor-pointer mt-1"
        />

        <div className="flex-1 min-w-0">
          {isEditing ? (
            <div className="flex items-center space-x-2">
              <input
                ref={inputRef}
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    saveEdit();
                  } else if (e.key === "Escape") {
                    e.preventDefault();
                    cancelEdit();
                  }
                }}
                onBlur={() => saveEdit()}
                className="w-full p-2 rounded border border-gray-300 dark:bg-gray-600 dark:text-gray-100 focus:outline-none"
              />
              <button
                onClick={saveEdit}
                className="px-2 py-1 bg-green-500 text-white rounded text-sm"
              >
                Save
              </button>
              <button
                onClick={cancelEdit}
                className="px-2 py-1 bg-gray-300 text-gray-800 rounded text-sm"
              >
                Cancel
              </button>
            </div>
          ) : (
            <div
              onDoubleClick={() => setIsEditing(true)}
              title="Double click to edit"
              className="cursor-text"
            >
              <span
                className={`block font-medium ${
                  todo.completed
                    ? "line-through text-gray-400"
                    : "text-gray-800 dark:text-gray-200"
                }`}
              >
                {todo.text}
              </span>
              <div className="flex items-center gap-2 mt-1">
                <motion.span
                  className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                    todo.priority === "High"
                      ? "bg-red-500 text-white"
                      : todo.priority === "Medium"
                      ? "bg-yellow-400 text-white"
                      : "bg-green-500 text-white"
                  }`}
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  {todo.priority}
                </motion.span>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {formattedDate}
                </span>
              </div>
            </div>
          )}
        </div>

        {!isEditing && (
          <div className="flex items-center gap-2 ml-3">
            <button
              onClick={() => setIsEditing(true)}
              className="text-sm px-2 py-1 rounded bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200"
            >
              Edit
            </button>
            <button
              onClick={() => deleteTodo(todo.id)}
              className="text-red-500 hover:text-red-700 font-bold text-lg"
            >
              ×
            </button>
          </div>
        )}
      </div>
    </Reorder.Item>
  );
}

// "use client";
// import { Reorder, motion } from "framer-motion";
// import { TodoType } from "./types";
// import { useState, useRef, useEffect } from "react";

// type TodoItemProps = {
//   todo: TodoType;
//   toggleComplete: (id: string) => void;
//   deleteTodo: (id: string) => void;
//   updateTodo: (id: string, newText: string) => void;
// };

// export default function TodoItem({
//   todo,
//   toggleComplete,
//   deleteTodo,
//   updateTodo,
// }: TodoItemProps) {
//   const [isEditing, setIsEditing] = useState(false);
//   const [editText, setEditText] = useState(todo.text);
//   const inputRef = useRef<HTMLInputElement | null>(null);

//   useEffect(() => {
//     if (isEditing) {
//       setEditText(todo.text);
//       inputRef.current?.focus();
//       inputRef.current?.select();
//     }
//   }, [isEditing, todo.text]);

//   const saveEdit = () => {
//     const trimmed = editText.trim();
//     if (!trimmed) {
//       // თუ ცარიელია, ვხურავთ რედაქტირებას (შეგიძლიათ სხვა ლოგიკა)
//       setIsEditing(false);
//       setEditText(todo.text);
//       return;
//     }
//     if (trimmed !== todo.text) updateTodo(todo.id, trimmed);
//     setIsEditing(false);
//   };

//   const cancelEdit = () => {
//     setIsEditing(false);
//     setEditText(todo.text);
//   };

//   return (
//     <Reorder.Item
//       value={todo}
//       id={todo.id}
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       exit={{ opacity: 0, y: -20 }}
//       whileDrag={{ scale: 1.03, boxShadow: "0 6px 18px rgba(0,0,0,0.18)" }}
//       className="flex items-center justify-between p-3 bg-white dark:bg-gray-700 rounded-lg shadow hover:shadow-lg transition-shadow"
//       role="listitem"
//     >
//       <div className="flex items-center space-x-3 w-full">
//         <motion.input
//           whileTap={{ scale: 0.9 }}
//           type="checkbox"
//           checked={todo.completed}
//           onChange={() => toggleComplete(todo.id)}
//           className="w-5 h-5 cursor-pointer"
//           aria-label={`Mark ${todo.text} as ${
//             todo.completed ? "incomplete" : "complete"
//           }`}
//         />

//         <div className="flex-1 min-w-0">
//           {isEditing ? (
//             <div className="flex items-center space-x-2">
//               <input
//                 ref={inputRef}
//                 value={editText}
//                 onChange={(e) => setEditText(e.target.value)}
//                 onKeyDown={(e) => {
//                   if (e.key === "Enter") {
//                     e.preventDefault();
//                     saveEdit();
//                   } else if (e.key === "Escape") {
//                     e.preventDefault();
//                     cancelEdit();
//                   }
//                 }}
//                 onBlur={() => saveEdit()}
//                 className="w-full p-2 rounded border border-gray-300 dark:bg-gray-600 dark:text-gray-100 focus:outline-none"
//               />
//               <button
//                 onClick={saveEdit}
//                 className="px-2 py-1 bg-green-500 text-white rounded text-sm"
//                 aria-label="Save edit"
//               >
//                 Save
//               </button>
//               <button
//                 onClick={cancelEdit}
//                 className="px-2 py-1 bg-gray-300 text-gray-800 rounded text-sm"
//                 aria-label="Cancel edit"
//               >
//                 Cancel
//               </button>
//             </div>
//           ) : (
//             <div
//               className={`flex items-center gap-3 truncate`}
//               onDoubleClick={() => setIsEditing(true)}
//               title="Double click to edit"
//             >
//               <span
//                 className={`truncate ${
//                   todo.completed
//                     ? "line-through text-gray-400"
//                     : "text-gray-800 dark:text-gray-200"
//                 }`}
//               >
//                 {todo.text}
//               </span>
//               <motion.span
//                 className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
//                   todo.priority === "High"
//                     ? "bg-red-500 text-white"
//                     : todo.priority === "Medium"
//                     ? "bg-yellow-400 text-white"
//                     : "bg-green-500 text-white"
//                 }`}
//                 animate={{ scale: [1, 1.05, 1] }}
//                 transition={{ repeat: Infinity, duration: 2 }}
//               >
//                 {todo.priority}
//               </motion.span>
//             </div>
//           )}
//         </div>

//         {!isEditing && (
//           <div className="flex items-center gap-2 ml-3">
//             <button
//               onClick={() => setIsEditing(true)}
//               className="text-sm px-2 py-1 rounded bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200"
//               aria-label="Edit todo"
//             >
//               Edit
//             </button>
//             <button
//               onClick={() => deleteTodo(todo.id)}
//               className="text-red-500 hover:text-red-700 font-bold text-lg"
//               aria-label="Delete todo"
//             >
//               ×
//             </button>
//           </div>
//         )}
//       </div>
//     </Reorder.Item>
//   );
// }
