"use client";

import { useState, useEffect, useRef } from "react";
import { TodoType, PriorityType } from "./types";
import TodoList from "./TodoList";

export default function TodoApp() {
  const [todos, setTodos] = useState<TodoType[]>([]);
  const [input, setInput] = useState("");
  const [priority, setPriority] = useState<PriorityType>("Low");
  const [sortBy, setSortBy] = useState<"Date" | "Priority">("Date");
  const [filter, setFilter] = useState<"All" | "Active" | "Completed">("All");

  const listRef = useRef<HTMLDivElement>(null);

  // Load from LocalStorage
  useEffect(() => {
    const stored = localStorage.getItem("todos");
    if (stored) setTodos(JSON.parse(stored));
  }, []);

  // Save to LocalStorage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (!input.trim()) return;

    const newTodo: TodoType = {
      id: crypto.randomUUID(),
      text: input.trim(),
      completed: false,
      timestamp: Date.now(),
      priority,
    };

    setTodos((prev) => [...prev, newTodo]);
    setInput("");
    setPriority("Low");

    // Smooth scroll to bottom
    setTimeout(() => {
      listRef.current?.scrollTo({
        top: listRef.current.scrollHeight,
        behavior: "smooth",
      });
    }, 100);
  };

  const deleteTodo = (id: string) =>
    setTodos((todos) => todos.filter((t) => t.id !== id));

  const toggleComplete = (id: string) =>
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );

  const updateTodo = (id: string, newText: string) =>
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, text: newText } : t))
    );

  const reorderTodos = (newTodos: TodoType[]) =>
    setTodos(newTodos.filter((t) => t !== undefined));

  // Sorting
  const sortedTodos = [...todos].sort((a, b) => {
    if (sortBy === "Priority") {
      const order: Record<PriorityType, number> = {
        High: 3,
        Medium: 2,
        Low: 1,
      };
      return order[b.priority] - order[a.priority];
    }
    return a.timestamp - b.timestamp;
  });

  // Filtering
  const filteredTodos = sortedTodos.filter((t) => {
    if (filter === "Active") return !t.completed;
    if (filter === "Completed") return t.completed;
    return true;
  });

  return (
    <div className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-md rounded-2xl p-6 shadow-lg flex flex-col max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4 text-center text-indigo-600">
        My To-do App
      </h2>

      {/* Input Section */}
      <div className="flex space-x-2 mb-4">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a new task"
          className="flex-1 p-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 dark:bg-gray-700 dark:text-gray-200"
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              addTodo();
            }
          }}
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as PriorityType)}
          className="border border-gray-300 rounded px-2 bg-white dark:bg-gray-700 dark:text-gray-200"
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
        <button
          disabled={!input.trim()}
          onClick={addTodo}
          className={`px-4 py-2 rounded transition-colors ${
            input.trim()
              ? "bg-indigo-600 hover:bg-indigo-700 text-white"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
        >
          Add
        </button>
      </div>

      {/* Sorting */}
      <div className="flex justify-center space-x-2 mb-4">
        {(["Date", "Priority"] as const).map((option) => (
          <button
            key={option}
            onClick={() => setSortBy(option)}
            className={`px-3 py-1 rounded-full font-semibold shadow-md transition-all ${
              sortBy === option
                ? "bg-blue-500 text-white"
                : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-blue-100 dark:hover:bg-gray-700"
            }`}
          >
            {option === "Date" ? "Date Added" : "Priority"}
          </button>
        ))}
      </div>

      {/* Filter */}
      <div className="flex justify-center space-x-2 mb-4">
        {(["All", "Active", "Completed"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1 rounded-full font-semibold shadow-md transition-all ${
              filter === f
                ? "bg-green-500 text-white"
                : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-green-100 dark:hover:bg-gray-700"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Todo List */}
      <div
        ref={listRef}
        className={`space-y-2 mb-4 ${
          filteredTodos.length > 4 ? "overflow-y-auto max-h-80" : ""
        }`}
      >
        <TodoList
          todos={filteredTodos}
          toggleComplete={toggleComplete}
          deleteTodo={deleteTodo}
          reorderTodos={reorderTodos}
          updateTodo={updateTodo}
        />
        {filteredTodos.length === 0 && (
          <p className="text-center text-gray-500 dark:text-gray-400">
            No tasks yet — add one above ✨
          </p>
        )}
      </div>

      {/* Clear Completed */}
      {todos.some((t) => t.completed) && (
        <div className="flex justify-center">
          <button
            onClick={() => setTodos(todos.filter((t) => !t.completed))}
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
          >
            Clear Completed
          </button>
        </div>
      )}
    </div>
  );
}

// "use client";

// import { useState, useEffect, useRef } from "react";
// import { Reorder, AnimatePresence } from "framer-motion";
// import { TodoType, PriorityType } from "./types";
// import TodoItem from "./TodoItem";

// export default function TodoApp() {
//   const [todos, setTodos] = useState<TodoType[]>([]);
//   const [input, setInput] = useState("");
//   const [priority, setPriority] = useState<PriorityType>("Low");
//   const [sortBy, setSortBy] = useState<"Date" | "Priority">("Date");
//   const [filter, setFilter] = useState<"All" | "Active" | "Completed">("All");

//   const listRef = useRef<HTMLDivElement>(null);

//   // Load from LocalStorage
//   useEffect(() => {
//     const stored = localStorage.getItem("todos");
//     if (stored) setTodos(JSON.parse(stored));
//   }, []);

//   // Save to LocalStorage
//   useEffect(() => {
//     localStorage.setItem("todos", JSON.stringify(todos));
//   }, [todos]);

//   const addTodo = () => {
//     if (!input.trim()) return;

//     const newTodo: TodoType = {
//       id: crypto.randomUUID(),
//       text: input.trim(),
//       completed: false,
//       timestamp: Date.now(),
//       priority,
//     };

//     setTodos((prev) => [...prev, newTodo]);
//     setInput("");
//     setPriority("Low");

//     // Scroll to bottom after adding
//     setTimeout(() => {
//       if (listRef.current) {
//         listRef.current.scrollTop = listRef.current.scrollHeight;
//       }
//     }, 50);
//   };

//   const deleteTodo = (id: string) => setTodos(todos.filter((t) => t.id !== id));

//   const toggleComplete = (id: string) =>
//     setTodos((prev) =>
//       prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
//     );

//   const reorderTodos = (newTodos: TodoType[]) =>
//     setTodos(newTodos.filter((t) => t !== undefined));

//   const sortedTodos = [...todos].sort((a, b) => {
//     if (sortBy === "Priority") {
//       const priorityOrder: Record<PriorityType, number> = {
//         High: 3,
//         Medium: 2,
//         Low: 1,
//       };
//       return (
//         priorityOrder[b.priority || "Low"] - priorityOrder[a.priority || "Low"]
//       );
//     } else return a.timestamp - b.timestamp;
//   });

//   const filteredTodos = sortedTodos
//     .filter((t) => t !== undefined)
//     .filter((t) => {
//       if (filter === "Active") return !t.completed;
//       if (filter === "Completed") return t.completed;
//       return true;
//     });

//   return (
//     <div className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-md rounded-2xl p-6 shadow-lg flex flex-col max-w-md mx-auto">
//       <h2 className="text-xl font-bold mb-4 text-center text-indigo-600">
//         My To-do App
//       </h2>

//       {/* Input */}
//       <div className="flex space-x-2 mb-4">
//         <input
//           type="text"
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//           placeholder="Add a new task"
//           className="flex-1 p-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 dark:bg-gray-700 dark:text-gray-200"
//           onKeyDown={(e) => e.key === "Enter" && addTodo()}
//         />
//         <select
//           value={priority}
//           onChange={(e) => setPriority(e.target.value as PriorityType)}
//           className="border border-gray-300 rounded px-2 bg-white dark:bg-gray-700 dark:text-gray-200"
//         >
//           <option value="Low">Low</option>
//           <option value="Medium">Medium</option>
//           <option value="High">High</option>
//         </select>
//         <button
//           onClick={addTodo}
//           className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition-colors"
//         >
//           Add
//         </button>
//       </div>

//       {/* Sorting */}
//       <div className="flex justify-center space-x-2 mb-4">
//         {(["Date", "Priority"] as const).map((option) => (
//           <button
//             key={option}
//             onClick={() => setSortBy(option)}
//             className={`px-3 py-1 rounded-full font-semibold shadow-md transition-all ${
//               sortBy === option
//                 ? "bg-blue-500 text-white"
//                 : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-blue-100 dark:hover:bg-gray-700"
//             }`}
//           >
//             {option === "Date" ? "Date Added" : "Priority"}
//           </button>
//         ))}
//       </div>

//       {/* Filter */}
//       <div className="flex justify-center space-x-2 mb-4">
//         {(["All", "Active", "Completed"] as const).map((f) => (
//           <button
//             key={f}
//             onClick={() => setFilter(f)}
//             className={`px-3 py-1 rounded-full font-semibold shadow-md transition-all ${
//               filter === f
//                 ? "bg-green-500 text-white"
//                 : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-green-100 dark:hover:bg-gray-700"
//             }`}
//           >
//             {f}
//           </button>
//         ))}
//       </div>

//       {/* Todo List */}
//       <div
//         ref={listRef}
//         className={`space-y-2 mb-4 ${
//           filteredTodos.length > 4 ? "overflow-y-auto max-h-80" : ""
//         }`}
//       >
//         <Reorder.Group
//           axis="y"
//           values={filteredTodos}
//           onReorder={reorderTodos}
//           className="space-y-2"
//         >
//           <AnimatePresence>
//             {filteredTodos.map((todo) => (
//               <TodoItem
//                 key={todo.id}
//                 todo={todo}
//                 toggleComplete={toggleComplete}
//                 deleteTodo={deleteTodo}
//               />
//             ))}
//           </AnimatePresence>
//         </Reorder.Group>
//       </div>

//       {/* Clear Completed */}
//       {todos.some((t) => t.completed) && (
//         <div className="flex justify-center">
//           <button
//             onClick={() => setTodos(todos.filter((t) => !t.completed))}
//             className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
//           >
//             Clear Completed
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }
