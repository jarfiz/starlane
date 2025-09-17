import { IMAGE_URL } from "@/components/movie/endpoint";
import { MovieData } from "@/components/movie/movie";
import Image from "next/image";
import Link from "next/link";

const MovieCard = ({ movieData }: { movieData: MovieData }) => {
  console.log(movieData);
  return (
    <div className="container mx-auto grid grid-cols-2 gap-3 px-4 py-40 md:grid-cols-3 md:gap-4 lg:grid-cols-4 lg:gap-6">
      {movieData.results.map((data) => (
        <Link key={data.id} href={`/movies/${data.id}`}>
          <figure className="group relative">
            <Image
              src={`${IMAGE_URL}${data.poster_path}`}
              width={500}
              height={500}
              alt={`Poster of ${data.title}`}
              className="size-full brightness-75 group-hover:brightness-100"
            />
            <figcaption className="absolute right-4 bottom-4 left-4 font-medium">
              <h1 className="line-clamp-1 hidden text-white group-hover:line-clamp-none">
                {data.title}
              </h1>
            </figcaption>
          </figure>
        </Link>
      ))}
    </div>
  );
};
export default MovieCard;
