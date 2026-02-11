import React from "react";
import { Button, Form } from "react-bootstrap";
import ReactStars from "react-stars";

const FilterMovies = ({
  filterTitle,
  setFilterTitle,
  filterRate,
  setFilterRate,
  resetFilter,
}) => {
  return (
    <Form className="container my-2 d-flex align-items-center gap-5">
      <Form.Group
        className="d-flex align-items-center gap-3"
        controlId="exampleForm.ControlInput1"
      >
        <Form.Label className="m-0">Filter by title:</Form.Label>
        <Form.Control
          onChange={(e) => setFilterTitle(e.target.value)}
          className="w-75"
          type="text"
          placeholder="Filter by movie's title"
          value={filterTitle}
        />
      </Form.Group>
      <Form.Group className="d-flex align-items-center align-self-end gap-3">
        <Form.Label className="m-0">Filter by rate:</Form.Label>
        <ReactStars
          value={filterRate}
          onChange={(rate) => setFilterRate(rate)}
          half={false}
          count={5}
          size={30}
          color2={"#ffd700"}
        />
      </Form.Group>
      <Button onClick={()=> resetFilter()} variant="dark">reset</Button>
    </Form>
  );
};

export default FilterMovies;
