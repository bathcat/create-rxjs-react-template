import { useCounter } from './hooks/use-counter';

function App() {
  const { count, increment, decrement, reset } = useCounter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
        <h1 className="text-4xl font-bold text-gray-800 mb-2 text-center">
          React + RxJS
        </h1>
        <p className="text-gray-600 text-center mb-8">
          Counter with persistent state
        </p>
        
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl p-8 mb-6">
          <div className="text-center">
            <p className="text-blue-100 text-sm font-medium mb-2">Current Count</p>
            <p className="text-6xl font-bold text-white">{count}</p>
          </div>
        </div>
        
        <div className="flex gap-3 mb-4">
          <button
            onClick={decrement}
            className="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 active:scale-95 transform"
          >
            -1
          </button>
          <button
            onClick={increment}
            className="flex-1 bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 active:scale-95 transform"
          >
            +1
          </button>
        </div>
        
        <button
          onClick={reset}
          className="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
        >
          Reset
        </button>
        
        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-sm text-gray-500 text-center">
            State persists in localStorage via <code className="bg-gray-100 px-2 py-1 rounded">PersistentSubject</code>
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;

