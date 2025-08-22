import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const BacteriaItem = () => {
  const { name } = useParams();

  const [nameParam, setNameParam] = useState(name);
  const [bacteria, setBacteria] = useState({});

  useEffect(() => {
    async function fetchSingleBacteria() {
      try {
        const response = await fetch(
          `http://localhost:8080/bacteria/name/${nameParam}`
        );
        const data = await response.json();
        setBacteria(data.data);
      } catch (error) {
        console.error(error);
      }
    }

    fetchSingleBacteria();
    // window.location.reload()

    // Return a cleanup function to reset nameParam when component unmounts
    return () => {
      setNameParam(name);
    };
  }, [nameParam, name]); // Include name in dependency array

  if (!bacteria.name) {
    return <h1>Loading...</h1>;
  }

  return (
    <div className="card m-3 m-lg-5 ">
      <div className="row g-0">
        <div className="col-md-4">
          <img
            src={`./public/images/${bacteria.image}`}
            className="d-block mx-lg-auto img-fluid"
            alt="Bacteria images"
            width="400"
            height="25000"
          />

          {/* <img src="./images/Bacillus_anthracis.jpeg" className="img-fluid  h-100"   width="100%" alt='hi' /> */}
        </div>
        <div className="col-md-8">
          <div className="card-body">
            <h2 className="card-title">{bacteria.name}</h2>
            <div className="card-text my-3">
              <p className="h5 m-0 p-0">Description:</p>
              {bacteria.description}
            </div>
            <div>
              <div className="h5 m-0 p-0">Features:</div>
              <ol>
                {bacteria.features.map((feature) => {
                  return <li key={feature}> {feature} </li>;
                })}
              </ol>
            </div>
            <div className="card-text my-3">
              <div className="h5 m-0 p-0">Disease(s) Caused:</div>
              {bacteria.disease_caused}
            </div>
            <div className="card-text my-3">
              <div className="h5 m-0 p-0">Host:</div>
              {bacteria.host_name}
            </div>
            <div className="card-text my-3">
              <div className="h5 m-0 p-0">Economic/Medical Importance:</div>
              {bacteria.economic_medical_importance}
            </div>
            <div className="card-text my-3">
              <div className="h5 m-0 p-0">Mode of transmission:</div>
              {bacteria.mode_of_transmission}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BacteriaItem;
