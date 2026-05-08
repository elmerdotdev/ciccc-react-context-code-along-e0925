import { useCount } from '../contexts/count/useCount';

const Home = () => {
  const { count, setCount } = useCount();

  return (
    <div>
      <h1>Context</h1>
      <p>
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Vel esse
        delectus perspiciatis odit maxime quisquam quasi corrupti placeat facere
        tempora.
      </p>
      <h2>Count: {count}</h2>
      <button
        className="border px-2 py-1 hover:bg-white hover:text-black cursor-pointer transition-colors"
        onClick={() => setCount((curr) => curr + 1)}
      >
        Increment +
      </button>
      <button
        className="border px-2 py-1 hover:bg-white hover:text-black cursor-pointer transition-colors"
        onClick={() => setCount((curr) => curr - 1)}
      >
        Decrement -
      </button>
    </div>
  );
};

export default Home;
