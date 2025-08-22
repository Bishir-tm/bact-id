import React from 'react'

const Hero = () => {
  return (
    <div className="container col-xxl-8 px-4 py-5">
        <div className="row flex-lg-row-reverse align-items-center g-5 py-5">
        <div className="col-10 col-sm-8 col-lg-6">
            <img src='./public/images/hero2.png' className="d-block mx-lg-auto img-fluid" alt="Bacteria images" width="400" height="25000"  />
        </div>
        <div className="col-lg-6">
            <h1 className="display-5 fw-bold lh-1 mb-3">Bacteria are micro organisms that possess a single cell</h1>
            <p className="display-6">They are the most abundant lifeforms on Earth.</p>
            <div className="d-grid gap-2 d-md-flex justify-content-md-start">
            <a href='#more' className="btn btn-outline-success btn-lg px-4 border-3">Learn More  <span className='fw-bolder fs-5'>&darr;</span> </a>
            </div>
        </div>
        </div>
    </div>
  )
}

export default Hero