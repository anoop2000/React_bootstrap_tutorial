
import React from "react";

function Grid(){
    return(
        <div>
            <div className="row">
            <div className="col-6 bg-primary text-white">50% width</div>
            <div className="col-6 bg-secondary text-white">50% width</div>
            </div>

            <br />

            <div className="row">
            <div className="col-4 bg-info p-3">4/12</div>
            <div className="col-8 bg-dark text-white p-3">8/12</div>
            </div>

            <br />

            <div className="container">
            <div className="row row-cols-3">
                <div className="col bg-warning p-3">Auto Grid</div>
                <div className="col bg-warning p-3">Auto Grid</div>
                <div className="col bg-warning p-3">Auto Grid</div>
            </div>
            </div>

            <br />

            <div className="row">
            <div className="col-md-3 bg-danger p-3">Sidebar</div>
            <div className="col-md-9 bg-light p-3">Content</div>
            </div>

            <br />

            <div className="row g-3">
            <div className="col-6 bg-success p-3">Gap between columns</div>
            <div className="col-6 bg-success p-3">Gap between columns</div>
            </div>

        </div>
    )
}

export default Grid