import React from "react";

const Footer = () => {
  return (
    <>
      <footer className="mb-0 text-center">
        <div className="d-flex align-items-center justify-content-center pb-5">
          <div className="col-md-6">
            <p className="mb-3 mb-md-0">Made with © {new Date().getFullYear()} by {" "}
              <a  href="https://my-portfolio-three-delta-67.vercel.app/" className="text-decoration-underline text-dark fs-5" target="_blank" rel="noreferrer">Abd El-Rahman Maher</a>
            </p>
            <a className="text-dark fs-4" href="https://github.com/abdomaaherrashad2003" target="_blank" rel="noreferrer">
              <i className="fa fa-github"></i>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
