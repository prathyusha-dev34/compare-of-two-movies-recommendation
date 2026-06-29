import React, { useEffect, useState } from "react";
import axios from "axios";
import { useCompare } from "../context/CompareContext";
import { useNavigate } from "react-router-dom";
import "../styles/compare.css";

function CompareMovies() {
  const { selectedMovies, clearMovies } = useCompare();

  const navigate = useNavigate();

  const [comparison, setComparison] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (selectedMovies.length !== 2) {
      alert("Please select 2 movies.");
      navigate("/");
      return;
    }

    fetchComparison();
  }, []);

  const fetchComparison = async () => {
    try {
      const token = localStorage.getItem("token");

      const movie1 = selectedMovies[0].imdbID;
      const movie2 = selectedMovies[1].imdbID;

      const response = await axios.get(
        `https://collect-dd4h.onrender.com/movies/compare?movie1=${movie1}&movie2=${movie2}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setComparison(response.data);
    } catch (error) {
      console.log(error);
      alert("Failed to compare movies.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  }

  if (!comparison) {
    return <h2>No comparison data.</h2>;
  }

  const movie1 = comparison.movie1;
  const movie2 = comparison.movie2;

  return (
    <div
      style={{
        padding: "30px",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "30px",
        }}
      >
        Movie Comparison
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(350px,1fr))",
          gap: "25px",
        }}
      >
        {/* Movie 1 */}

        <div
          style={{
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "20px",
          }}
        >
          <img
            src={movie1.poster}
            alt={movie1.title}
            style={{
              width: "100%",
              height: "450px",
              objectFit: "cover",
            }}
          />

          <h2>{movie1.title}</h2>

          <p>
            <b>Release Year:</b> {movie1.release_year}
          </p>

          <p>
            <b>Genre:</b> {movie1.genre}
          </p>

          <p>
            <b>Runtime:</b> {movie1.runtime}
          </p>

          <p>
            <b>Director:</b> {movie1.director}
          </p>

          <p>
            <b>Cast:</b> {movie1.cast}
          </p>

          <p>
            <b>IMDb Rating:</b> {movie1.imdb_rating}
          </p>

          <p>
            <b>User Rating:</b> {movie1.average_rating}
          </p>

          <p>
            <b>Total Reviews:</b> {movie1.total_reviews}
          </p>

          <p>
            <b>Plot:</b> {movie1.plot}
          </p>
        </div>

        {/* Movie 2 */}

        <div
          style={{
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "20px",
          }}
        >
          <img
            src={movie2.poster}
            alt={movie2.title}
            style={{
              width: "100%",
              height: "450px",
              objectFit: "cover",
            }}
          />

          <h2>{movie2.title}</h2>

          <p>
            <b>Release Year:</b> {movie2.release_year}
          </p>

          <p>
            <b>Genre:</b> {movie2.genre}
          </p>

          <p>
            <b>Runtime:</b> {movie2.runtime}
          </p>

          <p>
            <b>Director:</b> {movie2.director}
          </p>

          <p>
            <b>Cast:</b> {movie2.cast}
          </p>

          <p>
            <b>IMDb Rating:</b> {movie2.imdb_rating}
          </p>

          <p>
            <b>User Rating:</b> {movie2.average_rating}
          </p>

          <p>
            <b>Total Reviews:</b> {movie2.total_reviews}
          </p>

          <p>
            <b>Plot:</b> {movie2.plot}
          </p>
        </div>
      </div>

      <div
        style={{
          marginTop: "40px",
          padding: "20px",
          background: "#f4f4f4",
          borderRadius: "10px",
        }}
      >
        <h2>Comparison Summary</h2>

        <p>
          {Number(movie1.imdb_rating) >
          Number(movie2.imdb_rating)
            ? `${movie1.title} has a higher IMDb rating than ${movie2.title}.`
            : `${movie2.title} has a higher IMDb rating than ${movie1.title}.`}
        </p>

        <p>
          {movie1.average_rating >
          movie2.average_rating
            ? `${movie1.title} has a higher User Rating than ${movie2.title}.`
            : `${movie2.title} has a higher User Rating than ${movie1.title}.`}
        </p>

        <p>
          {movie1.total_reviews >
          movie2.total_reviews
            ? `${movie1.title} has more reviews.`
            : `${movie2.title} has more reviews.`}
        </p>
      </div>

      <div
        style={{
          marginTop: "30px",
          display: "flex",
          gap: "15px",
        }}
      >
        <button
          onClick={() => {
            clearMovies();
            navigate("/");
          }}
        >
          Compare Again
        </button>

        <button
          onClick={() => navigate("/")}
        >
          Back Home
        </button>
      </div>
    </div>
  );
}

export default CompareMovies;