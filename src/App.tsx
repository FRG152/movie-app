import { useEffect, useState } from "react";

const Card = ({ title }: { title: string }) => {
  const [count, setCount] = useState(0);
  const [hasLiked, setHasLiked] = useState(false);

  useEffect(() => {
    if (hasLiked) {
      setCount((prev) => prev + 1);
    }
  }, [hasLiked]);

  return (
    <div>
      <h2>
        {title} - {count}
      </h2>
      <button style={{ color: "white" }} onClick={() => setHasLiked(!hasLiked)}>
        {hasLiked ? "Liked" : "Like"}
      </button>
    </div>
  );
};

const App = () => {
  return (
    <div>
      <h2>Function Arrow component</h2>
      <Card title={"Star Wars"} />
      <Card title={"Avatar"} />
      <Card title={"The Lion King"} />
    </div>
  );
};

export default App;
