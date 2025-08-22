import React from 'react'
import Hero from './Hero';
const Home = () => {

    return (
        <div>
            <Hero />
            <div className='container'>
                {/* types of bacteria */}
                <div className="row bg-dark text-light" id='more' style={{minHeight: '150px'}}>

                    <div className="col-12 fs-2 p-5 border-bottom border-light border-4 w-100">
                        Bacteria come in a variety of shapes and sizes
                        <p className="lead fs-3">
                            But they can be classified into two main groups:
                        </p> 
                    </div>



                    <div className="col-12 col-md-6  p-5 ">
                        <div className='d-flex'>
                            <div className=''>
                                <h2>Spherical bacteria</h2> 
                                <p>
                                Also known as cocci, are the most common type of bacteria.
                                They can be found in clusters, chains, or pairs
                                </p>
                            </div>
                            <div>
                                <img src="../public/images/Acinetobacter.png"  className='d-block my-auto m-0 img-fluid' width={200} height={150} alt="" />
                            </div>
                        </div>
                    </div>
                    <div className="col-12 col-md-6 p-5 bg-success">
                        <div className='d-flex'>
                            <div className=''>
                                <h2>Rod-shaped bacteria</h2> 
                                <p>
                                Also known as bacilli, are another common type of bacteria. 
                                They can be found individually or in chains
                                </p>
                            </div>
                            <div>
                                <img src="./images/bacteria_rod.jpg" className='d-block my-auto m-0 img-fluid' width={200} height={200} alt="" />
                            </div>
                        </div>
                    </div>
                </div>
                
                {/* other types */}
                <div className="row lead text-white " style={{minHeight: '150px'}}>
                    <div className="col-md-6 bg-success p-5">
                        <h2>Are there any other types ?</h2>
                        <p>
                            In addition to these two main groups, there are also spiral-shaped bacteria 
                            (spirilla), comma-shaped bacteria (vibrios), and corkscrew-shaped bacteria 
                            (spirochaetes).
                        </p>
                    </div>
                    <div className="col-md-6 bg-dark fs-3 p-0">
                        <img src="./images/bacteria_other.webp " className='img-fluid h-100 w-100' alt="" />
                    </div>
                </div>

                {/* their physiology */}
                <div className="row lead text-white " style={{minHeight: '150px'}}>
                    <div className="col-md-6 bg-dark fs-3 p-0">
                        <img src="./images/bacteria_physiology.jpg" className='img-fluid h-100 w-100' alt="" />
                    </div>
                    <div className="col-md-6 bg-success p-5">
                        <h2>What is their physiology ?</h2>
                        <p>
                            Bacteria are prokaryotic organisms, which means that their cells do not have a 
                            nucleus or other membrane-bound organelles. Instead, their DNA is located in a 
                            single loop in the cytoplasm. Bacteria also have a cell wall that helps to protect 
                            them from the environment.
                        </p>
                    </div>
                </div>
            
            {/* How they reproduce */}
                <div className="row lead text-white  " style={{minHeight: '150px'}}>
                    <div className="col-md-6 bg-success p-5">
                        <h2>How do they reproduce ?</h2>
                        <p>
                            Bacteria reproduce by binary fission, which is a process of cell division in which 
                            one cell divides into two identical cells. This process can happen very quickly, so 
                            bacteria can multiply rapidly under favorable conditions.
                        </p>
                    </div>
                    <div className="col-md-6 bg-dark fs-3 p-0">
                        <img src="./images/bacteria_reproduce.jpg" className='img-fluid h-100 w-100' alt="" />
                    </div> 
                </div>

            </div>
            
        </div>
    )
}

export default Home