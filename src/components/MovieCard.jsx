import React, { useContext } from "react";
import { Button, Card } from "react-bootstrap";
import ReactStars from "react-stars";
import { YearContext } from "../App";

const MovieCard = ({ movie }) => {
    const year = useContext(YearContext);

    // console.log(year)
  return (
    <Card style={{ width: "18rem" }}>
      <Card.Img
        style={{ height: "20rem", objectFit: "contain" }}
        variant="top"
        src={movie.posterUrl}
      />
      <Card.Body>
        <Card.Title>{movie.title}</Card.Title>
        <Card.Text
          className="border p-2 rounded border-dark-subtle"
          style={{ height: "4rem", overflow: "scroll" }}
        >
          {movie.description}
        </Card.Text>
        <div className="d-flex align-items-center justify-content-between">
          <span>Rating: {movie.rate} / 5</span>
          <ReactStars
            count={5}
            size={24}
            color2={"#ffd700"}
            edit={false}
            half={false}
            value={movie.rate}
          />
        </div>
        <Card.Footer className="d-flex align-items-center justify-content-between">
          <Button variant="outline-dark">Watch Trailer</Button>
          <Button variant="dark">Download</Button>
        </Card.Footer>
      </Card.Body>
    </Card>
  );
};

export default MovieCard;
