import React from 'react'
import { Link } from 'react-router-dom'
import { useUser } from '../contexts/UserContext';
import LogoutButton from './LogoutButton';

const Nav = ({searchInput, handleSearch, searchOptions}) => {
    const { state: { user } } = useUser();
    const userIsLoggedIn = user !== null; // Adjust this based on your UserContext logic

    const searchOptionsList = searchOptions.map((option)=>{
        return (
            <option className='dropdown-item' onClick={()=> Location.href = `/bacteria/${option}`} style={{cursor: 'pointer', display: 'block', textDecoration: 'none', zIndex: '1000',}} key={option} >
                {/* <Link className=""    to={`bacteria/${option}`} > */}
                    { option }
                {/* </Link> */}
            </option>
        )
    })

  return (
    
    <nav className="navbar navbar-expand-lg  fw-bold bg-success py-3">
    {/* <Bacteria data={singleBacteriaData}/> */}
        <div className="container-fluid ">
           <div>
                <Link className="navbar-brand fs-2 text-white p-2 bg-dark " to="/">
                    BACT<span className='text-warning'>ID</span>
                </Link>
            </div> 
            <form className="d-flex flex-row">
                <input 
                    className="form-control rounded-0"
                    type="search" 
                    list='searchTerms'
                    name='searchInput'
                    value={searchInput}
                    onChange={handleSearch}
                    placeholder="Type to search..."
                    aria-label="Search" 
                    autoComplete='off'
                />
                
                { searchInput && <datalist id='searchTerms'>{searchOptionsList}</datalist> }
                <Link className="btn btn-dark rounded-0" style={{textDecoration: 'none'}}   to={`bacteria/${searchInput}`} >
                    Search
                </Link>
            </form>
            <div className=''>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent2" aria-controls="navbarSupportedContent2" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse w-100" id="navbarSupportedContent2">
                    <ul className="navbar-nav ms-auto mb-2 mb-lg-0 ">
                    <li className="nav-item text-center mx-3 ">
                        <Link className="nav-link text-white"  to="/">Home</Link>
                    </li>
                    <li className="nav-item text-center mx-3 ">
                        <Link className="nav-link text-white" to="/getAllBacteria">All Bacteria</Link>
                    </li>
                    {/* <li className="nav-item text-center mx-3 w-100 dropdown">
                        <Link className="nav-link text-white  dropdown-toggle" to="/" id="navbarDropdown2" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                            Select bacteria
                        </Link>
                        <ul className='dropdown-menu p-2 list-unstyled' style={{maxHeight: '400px', overflow: 'scroll', width: 'fit-content'}} aria-labelledby="navbarDropdown2">                            
                            {searchOptionsList}
                        </ul>
                    </li> */}
                    <li className="nav-item text-center mx-3 ">
                        <Link className="nav-link text-white " to='/biochemicalTest'>Biochemical Test</Link>
                    </li>
                    {userIsLoggedIn ? (
                        <LogoutButton />
                    ) : (
                        <div>
                            <li className="nav-item text-center mx-3 ">
                                <Link className="nav-link text-white"  to="/signup">Signup</Link>
                            </li>
                            <li className="nav-item text-center mx-3 ">
                                <Link className="nav-link text-white" to="/login">Login</Link>
                            </li>
                        </div>
                    )}
                    </ul>
                </div>
            </div>
        </div>
    </nav>
  )
}

export default Nav