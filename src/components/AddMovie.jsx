import React, { useState } from 'react'
import { Button, Form, Modal } from 'react-bootstrap';
import { FaCirclePlus } from 'react-icons/fa6';
import ReactStars from 'react-stars';

const AddMovie = ({ addNewMovie }) => {
  const [show, setShow] = useState(false);

  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [posterUrl, setPosterUrl] = useState("")
  const [rate, setRate] = useState(0)

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const handleTitle = (e) => {
    setTitle(e.target.value)
  }
  const handleDescription = (e) => {
    setDescription(e.target.value)
  }
  const handlePosterUrl = (e) => {
    setPosterUrl(e.target.value);
  }
  const handleRate = (newRate) => {
    setRate(newRate);
  }

  const handleAddMovie = () => {
    const newMovie = {
      id: Math.random(),
      title,
      description,
      posterUrl,
      rate
    }
    addNewMovie(newMovie);
    handleClose()
  }
  return (
    <div className="container my-3">
      <Button
        className="d-flex align-items-center gap-2"
        variant="primary"
        onClick={handleShow}
      >
        <FaCirclePlus size={28} />
        <span>Add movie</span>
      </Button>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Adding new movie</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Title</Form.Label>
              <Form.Control
                onChange={(e) => handleTitle(e)}
                type="text"
                placeholder="The hangover..."
                autoFocus
              />
            </Form.Group>
            <Form.Group
              className="mb-3"
              controlId="exampleForm.ControlTextarea1"
            >
              <Form.Label>Movie description</Form.Label>
              <Form.Control
                onChange={(e) => handleDescription(e)}
                placeholder="Type the movie description..."
                as="textarea"
                rows={3}
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Poster URL</Form.Label>
              <Form.Control
                onChange={(e) => handlePosterUrl(e)}
                type="text"
                placeholder="https://google.com/movie.png"
                autoFocus
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <ReactStars
              value={rate}
                onChange={(newRate) => handleRate(newRate)}
                half={false}
                count={5}
                size={30}
                color2={"#ffd700"}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleAddMovie}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default AddMovie