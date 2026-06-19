import { useEffect, useState } from "react";
import axios from "axios";

function Hero() {
  const [hero, setHero] = useState(null);

  useEffect(() => {
    fetchHero();
  }, []);

  const fetchHero = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/hero"
      );

      setHero(res.data[0]);
    } catch (error) {
      console.log(error);
    }
  };

  if (!hero) return <h2>Loading...</h2>;

  return (
    <div>
      <h1>{hero.title}</h1>

      <h2>{hero.subtitle}</h2>

      <p>{hero.description}</p>
    </div>
  );
}

export default Hero;