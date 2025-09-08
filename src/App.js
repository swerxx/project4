import { Navbar, Nav, NavDropdown, Container, Button } from "react-bootstrap";
import { FaShoppingCart } from "react-icons/fa";
import logo from "./logo.svg";
import left from "./left.jpg";
import github from "./github.png";
import downloadjpg from "./downloader.png";
import krest from "./krest.jpg";
import "./App.css";
import stars from "./stars.png";

function App() {
  return (
    <div className="App">
      <div style={{ backgroundColor: "white" }}>
        <header className="shadow">
          <div className="left">
            <img className="leftjpg" src={left} alt="" />
            <span>Overview Page</span>
          </div>
          <button className="btn-media" onClick={MediaMd}>Md</button>
          <button className="btn-media" onClick={MediaSm}>Sm</button>
          <div className="right">
            <img className="github" src={github} alt="" />
            <button>
              <img className="download" src={downloadjpg} alt="" />
              Free Download
            </button>
            <img className="krest" src={krest} alt="" />
          </div>
        </header>
        <Navbar bg="light" expand="lg">
          <Container>
            <Navbar.Brand href="#home">Start Bootstrap</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />

            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <Nav.Link href="#home">Home</Nav.Link>
                <Nav.Link href="#about">About</Nav.Link>
                <NavDropdown title="Shop" id="basic-nav-dropdown">
                  <NavDropdown.Item href="#action/1">
                    All Products
                  </NavDropdown.Item>
                  <NavDropdown.Item href="#action/2">Popular</NavDropdown.Item>
                  <NavDropdown.Item href="#action/3">New</NavDropdown.Item>
                </NavDropdown>
              </Nav>

              <Button variant="outline-dark">
                <FaShoppingCart className="me-1" />
                Cart{" "}
                <span className="badge bg-dark text-white ms-1 rounded-pill">
                  0
                </span>
              </Button>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        <section
          style={{ color: "white" }}
          className="sc-1 bg-dark text-center "
        >
          <h1>Shop in style</h1>
          <h5 style={{ color: "rgba(160, 160, 160, 1)" }}>
            With this shop hompeage template
          </h5>
        </section>

        <section className="sc-2">
          <div className="sc-2-container">
            <div className="div1">
              <div className="div-top">
                <span>450 x 300</span>
              </div>
              <div className="div-bottom text-center">
                <p
                  style={{
                    fontWeight: "bold",
                    fontSize: "20px",
                    marginTop: "24px",
                    marginBottom: "6px",
                  }}
                >
                  Fancy Product
                </p>
                <span style={{ fontWeight: "400", display: "block" }}>
                  $40.00 - $80.00
                </span>
                <button className="btn-1">View options</button>
              </div>
            </div>
            <div className="div1">
              <div className="div-top">
                <button className="btn-sale">Sale</button>
                <span>450 x 300</span>
              </div>
              <div className="div-bottom text-center">
                <p
                  style={{
                    fontWeight: "bold",
                    fontSize: "20px",
                    marginTop: "24px",
                    marginBottom: "6px",
                  }}
                >
                  Special Item
                </p>
                <img style={{ width: "100px" }} src={stars} alt="" />
                <span style={{ fontWeight: "400", display: "block" }}>
                  <b
                    style={{
                      color: "rgb(108, 117, 125)",
                      textDecoration: "line-through",
                      fontWeight: "400",
                    }}
                  >
                    $20.00
                  </b>{" "}
                  $18.00
                </span>
                <button className="btn-2">Add to card</button>
              </div>
            </div>
            <div className="div1">
              <div className="div-top">
                <button className="btn-sale">Sale</button>
                <span>450 x 300</span>
              </div>
              <div className="div-bottom text-center">
                <p
                  style={{
                    fontWeight: "bold",
                    fontSize: "20px",
                    marginTop: "24px",
                    marginBottom: "6px",
                  }}
                >
                  Sale Item
                </p>
                <span style={{ fontWeight: "400", display: "block" }}>
                  <b
                    style={{
                      color: "rgb(108, 117, 125)",
                      textDecoration: "line-through",
                      fontWeight: "400",
                    }}
                  >
                    $50.00
                  </b>{" "}
                  $25.00
                </span>
                <button className="btn-1">Add to card</button>
              </div>
            </div>
            <div className="div1">
              <div className="div-top">
                <span>450 x 300</span>
              </div>
              <div className="div-bottom text-center">
                <p
                  style={{
                    fontWeight: "bold",
                    fontSize: "20px",
                    marginTop: "24px",
                    marginBottom: "6px",
                  }}
                >
                  Popular Item
                </p>
                <img style={{ width: "100px" }} src={stars} alt="" />
                <span style={{ fontWeight: "400", display: "block" }}>
                  $40.00
                </span>
                <button className="btn-2">Add to card</button>
              </div>
            </div>
            <div className="div1">
              <div className="div-top">
                <button className="btn-sale">Sale</button>
                <span>450 x 300</span>
              </div>
              <div className="div-bottom text-center">
                <p
                  style={{
                    fontWeight: "bold",
                    fontSize: "20px",
                    marginTop: "24px",
                    marginBottom: "6px",
                  }}
                >
                  Sale Item
                </p>
                <span style={{ fontWeight: "400", display: "block" }}>
                  <b
                    style={{
                      color: "rgb(108, 117, 125)",
                      textDecoration: "line-through",
                      fontWeight: "400",
                    }}
                  >
                    $50.00
                  </b>{" "}
                  $25.00
                </span>
                <button className="btn-1">Add to card</button>
              </div>
            </div>
            <div className="div1">
              <div className="div-top">
                <span>450 x 300</span>
              </div>
              <div className="div-bottom text-center">
                <p
                  style={{
                    fontWeight: "bold",
                    fontSize: "20px",
                    marginTop: "24px",
                    marginBottom: "6px",
                  }}
                >
                  Fancy Product
                </p>
                <span style={{ fontWeight: "400", display: "block" }}>
                  $120.00 - $280.00
                </span>
                <button className="btn-1">View options</button>
              </div>
            </div>
            <div className="div1">
              <div className="div-top">
                <button className="btn-sale">Sale</button>
                <span>450 x 300</span>
              </div>
              <div className="div-bottom text-center">
                <p
                  style={{
                    fontWeight: "bold",
                    fontSize: "20px",
                    marginTop: "24px",
                    marginBottom: "6px",
                  }}
                >
                  Special Item
                </p>
                <img style={{ width: "100px" }} src={stars} alt="" />
                <span style={{ fontWeight: "400", display: "block" }}>
                  <b
                    style={{
                      color: "rgb(108, 117, 125)",
                      textDecoration: "line-through",
                      fontWeight: "400",
                    }}
                  >
                    $20.00
                  </b>{" "}
                  $18.00
                </span>
                <button className="btn-2">Add to card</button>
              </div>
            </div>
            <div className="div1">
              <div className="div-top">
                <span>450 x 300</span>
              </div>
              <div className="div-bottom text-center">
                <p
                  style={{
                    fontWeight: "bold",
                    fontSize: "20px",
                    marginTop: "24px",
                    marginBottom: "6px",
                  }}
                >
                  Popular Item
                </p>
                <img style={{ width: "100px" }} src={stars} alt="" />
                <span style={{ fontWeight: "400", display: "block" }}>
                  $40.00
                </span>
                <button className="btn-2">Add to card</button>
              </div>
            </div>
          </div>
        </section>
        <footer>
          <span>Copyright © Your Website 2023</span>
        </footer>
      </div>
    </div>
  );
}

export default App;

function MediaMd() {
  document.documentElement.className = "media";
}

function MediaSm() {
  document.documentElement.className = "media2";
}
