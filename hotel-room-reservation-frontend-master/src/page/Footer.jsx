import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="container-fluid bg-success text-light py-5 mt-5">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 col-md-6 mb-4 mb-md-0">
            <h5 className="text-uppercase">Hotel Booking System</h5>
            <p>
              Being a 24/7 Hotel is one of our best amenities because we can
              offer our customer unrestricted freedom of access from sun up to
              sun down and everywhere in between. You no longer have to worry
              about anything in Hotel at any time!
            </p>
          </div>

          <div className="col-lg-2 col-md-6 mb-4 mb-md-0">
            <h5 className="text-uppercase">About us</h5>
            <ul className="list-unstyled mb-0">
              <li><a href="#!" className="text-light">Our Story</a></li>
              <li><a href="#!" className="text-light">Mission & Vision</a></li>
              <li><a href="#!" className="text-light">Leadership</a></li>
              <li><a href="#!" className="text-light">Newsroom</a></li>
            </ul>
          </div>

          <div className="col-lg-2 col-md-6 mb-4 mb-md-0">
            <h5 className="text-uppercase">Contact us</h5>
            <ul className="list-unstyled mb-0">
              <li><a href="#!" className="text-light">Customer Support</a></li>
              <li><a href="#!" className="text-light">Feedback</a></li>
              <li><a href="#!" className="text-light">Live Chat</a></li>
              <li><a href="#!" className="text-light">Find Us</a></li>
            </ul>
          </div>

          <div className="col-lg-2 col-md-6 mb-4 mb-md-0">
            <h5 className="text-uppercase">Careers</h5>
            <ul className="list-unstyled mb-0">
              <li><a href="#!" className="text-light">Open Positions</a></li>
              <li><a href="#!" className="text-light">Internships</a></li>
              <li><a href="#!" className="text-light">Life at ServeWay</a></li>
              <li><a href="#!" className="text-light">Employee Stories</a></li>
            </ul>
          </div>

          <div className="col-lg-2 col-md-6 mb-4 mb-md-0">
            <h5 className="text-uppercase">Links</h5>
            <ul className="list-unstyled mb-0">
              <li><a href="#!" className="text-light">Terms of Service</a></li>
              <li><a href="#!" className="text-light">Privacy Policy</a></li>
              <li><a href="#!" className="text-light">FAQs</a></li>
              <li><a href="#!" className="text-light">Sitemap</a></li>
            </ul>
          </div>
        </div>

        <hr className="mb-4" />

        <div className="text-center mb-4">
          <span className="me-3">Register for free</span>
          <Link to="/user/customer/register">
            <button
              type="button"
              className="btn btn-outline-light btn-rounded bg-color text-color"
            >
              Sign up!
            </button>
          </Link>
        </div>

        <hr className="mb-4" />

        <div className="text-center">
          © 2025 Copyright:{" "}
          <a
            className="text-light"
            href="shirsesumedh22@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            shirsesumedh22@gmail.com
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
