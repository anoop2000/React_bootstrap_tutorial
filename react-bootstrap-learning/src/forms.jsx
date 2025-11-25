import React from "react";

function Forms(){
    return (
        <div>
            <input className="form-control" placeholder="Text input" />

            <br />

            <input type="email" className="form-control" placeholder="Email" />

            <br />

            <input type="password" className="form-control" placeholder="Password" />

            <br />

            <select className="form-select">
            <option>Select an option</option>
            <option>Option 1</option>
            </select>

            <br />

            <button className="btn btn-success w-100">Submit</button>


        </div>
    )
}

export default Forms