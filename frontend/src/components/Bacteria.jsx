import React, { useEffect, useState } from "react";

const Bacteria = () => {
  const [bacteria, setBacteria] = useState([]);

  useEffect(() => {
    async function fetchBacteria() {
      try {
        const response = await fetch(`http://localhost:8080/bacteria/`);
        const data = await response.json();
        setBacteria(data);
      } catch (error) {
        console.error(error);
      }
    }

    fetchBacteria();
  }, []);

  if (!bacteria) {
    return <h1>Loading...</h1>;
  }

  const BacteriaElements = bacteria.map((bacterium) => {
    return (
      <div className="card m-3 m-lg-5 " key={bacterium._id}>
        <div className="row g-0">
          <div className="col-md-4 border border-end">
            <img
              src={`./public/images/${bacterium.image}`}
              alt=""
              className="img img-fluid h-100"
            />
            {/* <svg className="bd-placeholder-img h-100" width="100%"  xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Placeholder: Image" preserveAspectRatio="xMidYMid slice" focusable="false"><title>Placeholder</title><rect width="100%" height="100%" fill="#868e96"></rect><text x="50%" y="50%" fill="#dee2e6" dy=".3em">Image</text></svg> */}
          </div>
          <div className="col-md-8">
            <div className="card-body">
              <h2 className="card-title">{bacterium.name}</h2>
              <div className="card-text my-3">
                <p className="h5 m-0 p-0">Description:</p>
                {bacterium.description}
              </div>
              <div>
                <div className="h5 m-0 p-0">Features:</div>
                <ol>
                  {bacterium.features.map((feature) => {
                    return <li key={feature}> {feature} </li>;
                  })}
                </ol>
              </div>
              <div className="card-text my-3">
                <div className="h5 m-0 p-0">Disease(s) Caused:</div>
                {bacterium.disease_caused}
              </div>
              <div className="card-text my-3">
                <div className="h5 m-0 p-0">Host:</div>
                {bacterium.host_name}
              </div>
              <div className="card-text my-3">
                <div className="h5 m-0 p-0">Economic/Medical Importance:</div>
                {bacterium.economic_medical_importance}
              </div>

              <div className="card-text my-3">
                <div className="h5 m-0 p-0">Mode of transmission:</div>
                {bacterium.mode_of_transmission}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  });

  if (!BacteriaElements) {
    return (
      <div className="d-flex justify-content-center display-1">
        <h1 className="text-center text-dark">Loading...</h1>
      </div>
    );
  }
  return <div style={{ minHeight: "100vh" }}>{BacteriaElements}</div>;
};

export default Bacteria;
