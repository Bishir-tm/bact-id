import React from "react";

const Footer = () => {
  return (
    <div className="mb-0 mt-5 position-relative " style={{ bottom: 0 }}>
      <footer className="y-3 ">
        <p className="text-center  text-light fs-3 bg-dark py-5 mb-0">
          © Bishir TM Inc - {new Date().getFullYear()}. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default Footer;
