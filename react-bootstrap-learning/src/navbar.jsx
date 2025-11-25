
import React from "react";

function Navbar(){
    return (

        <div>
            <nav className="navbar navbar-dark bg-dark p-3">
            <a className="navbar-brand" href="#">Simple Navbar</a>
            </nav>

            <br />

            <nav className="navbar navbar-light bg-light p-3">
            <span className="navbar-brand mb-0 h1">Light Navbar</span>
            </nav>

            <br />

            <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
            <div className="container-fluid">
                <a className="navbar-brand" href="#">Brand</a>
            </div>
            </nav>

            <br />

            <nav className="navbar bg-warning">
            <div className="container-fluid">
                <a className="navbar-brand">Yellow Navbar</a>
            </div>
            </nav>

            <br />

            <nav className="navbar navbar-expand-lg bg-success">
            <div className="container-fluid">
                <a className="navbar-brand text-white">Navbar with Menu</a>
            </div>
            </nav>


        </div>
    )
}

export default Navbar