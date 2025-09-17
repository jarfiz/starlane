import MovieCard from "@/components/movie/card";
import { popular } from "@/components/movie/endpoint";
import { MovieData } from "@/components/movie/movie";

const Movie = async () => {
  const res = await fetch(popular, {
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${process.env.API_KEY}`,
    },
    cache: "force-cache",
  });

  const data: MovieData = await res.json();

  return (
    <div>
      <MovieCard movieData={data} />
    </div>
  );
};
export default Movie;
