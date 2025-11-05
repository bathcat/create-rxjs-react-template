import { useCounter } from './hooks/use-counter';
import { Button } from '@/components/ui/button';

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
          <Button
            onClick={decrement}
            variant="destructive"
            size="lg"
            className="flex-1"
          >
            -1
          </Button>
          <Button
            onClick={increment}
            size="lg"
            className="flex-1 bg-green-500 hover:bg-green-600"
          >
            +1
          </Button>
        </div>
        
        <Button
          onClick={reset}
          variant="outline"
          size="lg"
          className="w-full"
        >
          Reset
        </Button>
        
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

