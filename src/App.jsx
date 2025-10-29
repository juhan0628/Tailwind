import { useState } from "react";

export default function CounterApp() {
  const [count, setCount] = useState(0);

  // 증가/감소 함수
  const increment = (value) => setCount(count + value);
  const decrement = (value) => setCount(count - value);

  // 색상 결정 함수
  const getCountColor = () => {
    if (count >= 500) return "text-purple-500";
    if (count >= 50) return "text-blue-500";
    if (count >= 5) return "text-green-500";

    if (count <= -500) return "text-yellow-500";
    if (count <= -50) return "text-orange-500";
    if (count <= -5) return "text-red-500";

    return "text-gray-700"; // 기본 색상
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <h1 className={`text-6xl font-bold mb-10 ${getCountColor()}`}>{count}</h1>

      <div className="flex space-x-4 mb-6">
        <button
          className="px-4 py-2 bg-green-400 text-white rounded hover:bg-green-500 transition"
          onClick={() => increment(1)}
        >
          +1
        </button>
        <button
          className="px-4 py-2 bg-green-400 text-white rounded hover:bg-green-500 transition"
          onClick={() => increment(10)}
        >
          +10
        </button>
        <button
          className="px-4 py-2 bg-green-400 text-white rounded hover:bg-green-500 transition"
          onClick={() => increment(100)}
        >
          +100
        </button>
      </div>

      <div className="flex space-x-4">
        <button
          className="px-4 py-2 bg-red-400 text-white rounded hover:bg-red-500 transition"
          onClick={() => decrement(1)}
        >
          -1
        </button>
        <button
          className="px-4 py-2 bg-red-400 text-white rounded hover:bg-red-500 transition"
          onClick={() => decrement(10)}
        >
          -10
        </button>
        <button
          className="px-4 py-2 bg-red-400 text-white rounded hover:bg-red-500 transition"
          onClick={() => decrement(100)}
        >
          -100
        </button>
      </div>
    </div>
  );
}
