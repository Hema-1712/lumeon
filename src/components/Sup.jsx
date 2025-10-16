import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Accordion, Card, Form, Button } from "react-bootstrap";

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Sup() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);


  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi! 👋 How can we help you today?" },
  ]);
  const [input, setInput] = useState("");

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setMessages([...messages, { from: "user", text: input }]);
    setInput("");
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { from: "bot", text: "Thanks for your message! A support agent will reply shortly." },
      ]);
    }, 1000);
  };
  

  return (
      <>
        {/* Navbar */}


   <nav
  className="navbar navbar-expand-lg px-4 shadow-sm"
  style={{ backgroundColor: '#007BFF' }}
  data-aos="fade-right"
>
  <div className="container-fluid">
    {/* Brand Logo + Text */}
    <Link className="navbar-brand text-black fw-bold d-flex align-items-center" to="/">
      <img
        src={icon}
        alt="logo"
        className="img-fluid me-2"
        loading="eager"
        style={{ width: "45px", height: "45px", borderRadius: "8px" }}
      />
        LUMEON
    </Link>

    {/* Toggler */}
    <button
      className="navbar-toggler bg-white mx-2"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#mainNavbar"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    {/* Menu Items */}
    <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
      <ul className="navbar-nav align-items-lg-center">
        <li className="nav-item mx-2">
          <Link to="/" className="nav-link text-black d-flex align-items-center">Home</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/shop" className="nav-link text-black d-flex align-items-center">Our Product</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/about" className="nav-link text-black d-flex align-items-center">About Us</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/contact" className="nav-link text-black d-flex align-items-center">Get in Touch</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/blog" className="nav-link text-black d-flex align-items-center">Blog</Link>
        </li>
         <li className="nav-item mx-2">
          <Link to="/track" className="nav-link text-black d-flex align-items-center">Track By Order</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/sup" className="nav-link text-black d-flex align-items-center">Help & Support</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/signin" className="nav-link text-black d-flex align-items-center">Get Started</Link>
        </li>

        {/* Search Bar */}
        <li className="nav-item mx-2 mb-3">
          <form className="d-flex" role="search">
            <input
              className="form-control"
              type="search"
              placeholder="Search..."
              aria-label="Search"
            />
           
          </form>
        </li>

        {/* Cart Icon */}
        <li className="nav-item mx-2 mb-3">
          <Link
            to="/cart"
            className="btn btn-warning fw-bold d-flex align-items-center"
            style={{ fontSize: "1.2rem" }}
          >
            🛒
          </Link>
        </li>

        {/* Login Button */}
        <li className="nav-item mx-2">
          <Link
            to="/login"
            className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
          >
            Login
          </Link>
        </li>
      </ul>
    </div>
  </div>
</nav>

  
  
     



  
    <div className="bg-light py-5" style={{ minHeight: "100vh", position: "relative" }}>
      <Container>
        {/* Page Heading */}
        <h2 className="text-center fw-bold mb-4">Help & Support</h2>
        <p className="text-center text-muted mb-5 w-75 mx-auto">
          Need help with your order, product, or account? 
          Browse through our FAQs or reach out to our support team.  
          We’re here to assist you!
        </p>

        <Row className="g-4">
          {/* FAQ Section */}
          <Col md={7}>
            <Card className="p-4 shadow-sm rounded">
              <h4 className="fw-bold mb-3">Frequently Asked Questions</h4>
              <Accordion defaultActiveKey="0" alwaysOpen>
                <Accordion.Item eventKey="0">
                  <Accordion.Header>How can I track my order?</Accordion.Header>
                  <Accordion.Body>
                    Go to the <strong>Track My Order</strong> page, enter your Order ID 
                    and registered email/phone to check the real-time status of your order.
                  </Accordion.Body>
                </Accordion.Item>

                <Accordion.Item eventKey="1">
                  <Accordion.Header>What is the return policy?</Accordion.Header>
                  <Accordion.Body>
                    You can return any product within <strong>7 days</strong> of delivery 
                    if it is unused, in original packaging, and has all accessories.  
                    Check our <strong>Return Policy</strong> page for more details.
                  </Accordion.Body>
                </Accordion.Item>

                <Accordion.Item eventKey="2">
                  <Accordion.Header>How do I claim warranty?</Accordion.Header>
                  <Accordion.Body>
                    Most products come with a <strong>1-year warranty</strong>.  
                    Please contact our support team with your invoice and product details 
                    to claim warranty service.
                  </Accordion.Body>
                </Accordion.Item>

                <Accordion.Item eventKey="3">
                  <Accordion.Header>Do you offer installation services?</Accordion.Header>
                  <Accordion.Body>
                    Yes, we provide installation services for selected products like TVs, 
                    washing machines, and air conditioners.  
                    Our team will contact you after delivery for scheduling.
                  </Accordion.Body>
                </Accordion.Item>
              </Accordion>
            </Card>
          </Col>

          {/* Contact Support Form */}
          <Col md={5}>
            <Card className="p-4 shadow-sm rounded">
              <h4 className="fw-bold mb-3">Need More Help?</h4>
              <p className="text-muted">
                Fill out the form below and our support team will get back to you shortly.
              </p>
              <Form>
                <Form.Group className="mb-3">
                  <Form.Label>Name</Form.Label>
                  <Form.Control type="text" placeholder="Enter your name" required />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control type="email" placeholder="Enter your email" required />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Issue</Form.Label>
                  <Form.Control as="textarea" rows={3} placeholder="Describe your issue..." required />
                </Form.Group>

                <Button type="submit" variant="primary" className="w-100">
                  Submit Ticket
                </Button>
              </Form>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Floating Live Chat Button */}
      <div
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          zIndex: 1000,
        }}
      >
        {!chatOpen ? (
          <Button
            variant="primary"
            className="rounded-circle shadow"
            style={{ width: "60px", height: "60px", fontSize: "24px" }}
            onClick={() => setChatOpen(true)}
          >
            💬
          </Button>
        ) : (
          <Card style={{ width: "300px", height: "400px" }} className="shadow">
            <Card.Header className="d-flex justify-content-between align-items-center">
              <strong>Live Chat</strong>
              <Button
                variant="outline-danger"
                size="sm"
                onClick={() => setChatOpen(false)}
              >
                ✖
              </Button>
            </Card.Header>
            <Card.Body style={{ overflowY: "auto", fontSize: "0.9rem" }}>
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`mb-2 p-2 rounded ${
                    msg.from === "user"
                      ? "bg-primary text-white text-end"
                      : "bg-light text-dark text-start border"
                  }`}
                >
                  {msg.text}
                </div>
              ))}
            </Card.Body>
            <Card.Footer>
              <Form onSubmit={handleSend} className="d-flex">
                <Form.Control
                  type="text"
                  placeholder="Type a message..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                />
                <Button type="submit" variant="primary" className="ms-2">
                  Send
                </Button>
              </Form>
            </Card.Footer>
          </Card>
        )}
      </div>
    </div>
 

    
    
     
  
    {/* Footer */}
        <footer>
          <div className="footer-content p-4 d-flex justify-content-around flex-wrap"data-aos="slide-right">
            
                             <div className="footer-links">
                              <h4>
                               LUMEON
                              </h4>

              <ul>
                 <li><a href="#">About Us</a></li>
              <li><a href="#" >Careers</a></li>
              <li><a href="#" >Blog</a></li>
              <li><a href="#" >Contact</a></li>

              </ul>
            </div>
               
  
            <div className="footer-links">
              <h3>SHOP</h3>
              <ul>
                <li><a href="#" >All Products</a></li>
              <li><a href="#" >Categories</a></li>
              <li><a href="#" >Track by Order</a></li>
                            <li><a href="#" >Quality Check</a></li>

              </ul>
            </div>
  
            <div className="footer-links">
              <h3>SUPPORT</h3>
              <ul>
               <li><a href="#" >Help Center</a></li>
              <li><a href="#" >FAQs</a></li>
              <li><a href="#" >Privacy Policy</a></li>
              <li><a href="#" >Terms & Conditions</a></li>

            </ul>

            </div>

            <div className="footer-links">
              <h4 className="text-white mb-3">Stay Updated</h4>
              <p className="mb-3">     Subscribe for the latest digital assets & offers.</p>
              <form className="d-flex flex-column flex-sm-row gap-2">
                <input type="email" clasName="form-control" placeholder="Enter your email" required />
                <button className="btn btn-danger">Subscribe</button>
              </form>
            </div>
          </div>
         <div className="footer-bottom"data-aos="flip-right">
                       <div className="icons"data-aos="flip-right">
                        <i className="bi bi-facebook"></i>
                        <i className="bi bi-linkedin"></i>
                        <i className="bi bi-pinterest"></i>
                        <i className="bi bi-whatsapp"></i>
                        <i className="bi bi-instagram"></i>
                      </div>
                         <p>Lumeon &copy; 2025 All rights reserved.</p>
                         </div>
        </footer>
      </>
    );
  }
  
  export default Sup;
  