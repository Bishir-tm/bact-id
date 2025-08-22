// src/BactIdForm.js
import React, { useState } from "react";
import { bacteriaData } from "../bacteriaData";

// Function to get the list of biochemical tests
const getBiochemicalTests = () => [
  "Gram Reactivity",
  "Cell Shape",
  "Morphology",
  "Indole Test",
  "Methyl Red Test",
  "Voges-Proskauer Test",
  "Citrate Test",
  "TSI (S/B)",
  "Gas",
  "Mannitol Test",
  "Lactose Test",
  "H2S Test",
  "Catalase Test",
  "Oxidase Test",
  "Urease Test",
  "Starch Test",
  "Motility Test",
  "Temperature",
];

// Function to get the list of bacteria
const getBacteriaList = () => bacteriaData;

const BactIdForm = () => {
  // State to track selected test values
  const [selectedTests, setSelectedTests] = useState({});

  // Function to handle test selection
  const handleTestSelection = (testName, value) => {
    setSelectedTests((prevSelectedTests) => ({
      ...prevSelectedTests,
      [testName]: prevSelectedTests[testName] === value ? "" : value, // Unselect if already selected
    }));
  };

  // Function to handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Call a function to get the list of matching bacteria based on selected tests
    const matchingBacteria = getMatchingBacteria(selectedTests);

    // Display or process the matchingBacteria as needed
  };

  // Call a function to define the structure of the biochemical tests and bacteria
  const biochemicalTests = getBiochemicalTests();

  // Function to get options for a test
  const getOptionsForTest = (test) => {
    switch (test) {
      case "Temperature":
        return ["15 °", "45 °"];
      case "Cell Shape":
        return [
          "Cocci/Bacilli",
          "Cocci",
          "Bacilli",
          "Rounded",
          "Straight Rods",
        ];
      case "Motility Test":
        return ["M", "NM", "Varies"];
      case "TSI (S/B)":
        return ["A/A", "A/K", "K/A", "K/K"];
      case "Morphology":
        return ["In Pairs", "Single Cells", "In Clusters", "In chain"];
      default:
        return ["+", "-", "±", "NP"];
    }
  };

  // Function to get matching bacteria based on selected tests
  const getMatchingBacteria = (selectedTests) => {
    const bacteriaList = getBacteriaList();

    if (Object.keys(selectedTests).length === 0) {
      // No tests selected, return all bacteria
      return bacteriaList;
    }

    const matchingBacteria = bacteriaList.filter((bacteria) => {
      return Object.entries(selectedTests).every(([test, isSelected]) => {
        if (isSelected && test !== "Temperature" && test !== "Cell Shape") {
          // Check if the test is 'Motility Test'
          if (test === "Motility Test") {
            // Convert the result to 'M' for motile and 'NM' for non-motile
            return (
              (bacteria.tests[test] === "M" && isSelected === "M") ||
              (bacteria.tests[test] === "NM" && isSelected === "NM")
            );
          } else if (test === "Craziness Test") {
            // Convert the result to 'M' for motile and 'NM' for non-motile
            return (
              (bacteria.tests[test] === "M" && isSelected === "M") ||
              (bacteria.tests[test] === "NM" && isSelected === "NM")
            );
          }
          // For other tests, check if the selected value matches
          return bacteria.tests[test] === isSelected;
        } else if (
          isSelected &&
          (test === "Temperature" || test === "Cell Shape")
        ) {
          // For 'Temperature' and 'Cell Shape', check if the selected value matches
          return bacteria.tests[test] === isSelected;
        }
        // If the test is not 'Temperature', 'Cell Shape', or 'Motility Test', or it is not selected, return true
        return true;
      });
    });

    return matchingBacteria;
  };

  const ThoseThatMatch = getMatchingBacteria(selectedTests).map((bacteria) => (
    <li key={bacteria.name}>
      <strong>{bacteria.name}</strong>
      <p>{bacteria.info}</p>
      {/* Add more details as needed */}
    </li>
  ));

  return (
    <div className="container-fluid bg-dark ">
      <h1
        className="text-white shadow shadow-lg text-center p-3"
        style={{ fontWeight: 900 }}
      >
        Select below to Filter Test Results
      </h1>
      <h1
        className="position-sticky top-0 text-white shadow shadow-lg text-center py-2"
        style={{ fontWeight: 900 }}
      >
        <span className="text-danger">
          {ThoseThatMatch && ThoseThatMatch.length}
        </span>{" "}
        Found
      </h1>
      <div className="container-fluid py-5 ">
        <form onSubmit={handleSubmit} className="w-100">
          {" "}
          {/* onSubmit has been removed */}
          <div className="row text-center text-light ">
            {biochemicalTests.map((test) => (
              <div
                key={test}
                className="col m-2 border border-3 border-success rounded rounded-5 fs-3 fw-bold form-check-inline d-flex flex-column "
              >
                <label className="fs-3 fw-bold p-2 form-check  form-check-inline p-0">
                  <div className="text-center">{test}</div>
                  {test === "Temperature" || test === "Cell Shape" ? (
                    <select
                      className="form-control mt-2 form-select w-100"
                      value={selectedTests[test]}
                      onChange={(e) =>
                        handleTestSelection(test, e.target.value)
                      }
                    >
                      <option value="">Select</option>
                      {getOptionsForTest(test).map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  ) : (
                    getOptionsForTest(test).map((option) => (
                      <div
                        key={option}
                        className="form-check form-check-inline d-flex flex-column justify-content-center"
                      >
                        <input
                          type="checkbox"
                          id={`${test}-${option}`} /* Unique ID */
                          className="btn-check"
                          name={test}
                          value={option}
                          checked={selectedTests[test] === option}
                          onChange={() => handleTestSelection(test, option)}
                        />
                        <label
                          className="fs-3 fw-bold p-3 btn btn-outline-success form-group"
                          htmlFor={`${test}-${option}`}
                        >
                          {option}
                        </label>
                      </div>
                    ))
                  )}
                </label>
              </div>
            ))}
          </div>
          {/* Submit button */}
          {/* <button type="submit" className="w-100 btn btn-primary btn-lg btn-block">
            Submit
          </button> */}
          {/* Display all bacteria or matching bacteria */}
          <div className="text-light">
            <h2>{ThoseThatMatch.length} Bacteria Found:</h2>
            <ul>{ThoseThatMatch}</ul>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BactIdForm;
