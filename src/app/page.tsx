"use client";

import TodoApp from "./Components/TodoApp";

export default function TodoPage() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-300 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 animate-gradient-x"></div>

      {/* Page Content */}
      <div className="relative z-10 p-8 flex flex-col items-center">
        <h1 className="text-4xl font-bold text-center text-indigo-600 mb-6">
          To-do App
        </h1>
        <TodoApp />
      </div>
    </div>
  );
}

// "use client";
// import TodoApp from "./Components/TodoApp";

// export default function TodoPage() {
//   return (
//     <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-8">
//       <h1 className="text-4xl font-bold text-center text-indigo-600 mb-6">
//         To-do App
//       </h1>
//       <TodoApp />
//     </div>
//   );
// }
