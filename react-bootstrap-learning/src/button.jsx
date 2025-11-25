
import React from "react";

function Welcome(){

    return (
        <div>
            <button className="btn btn-danger">danger</button>
            <br/>
            <br/>
            <button className="btn btn-dark">dark</button>
            <br/>
            <br/>
            <button className="btn btn-link">click here</button>
            <br/>
            <br/>
            <h1 style={{color:"red"}}>welcome</h1>
             <h1 className="red-text">welcome</h1>
            <br/>
            <br/>

            <button className="btn btn-outline-primary">primary</button>
            <button className="btn btn-primary btn-lg">large</button>
            <br/>
            <br/>
            <button className="btn btn-primary w-100">full width button</button>
            <br/>
            <br/>
            <button className="btn btn-secondary">full width button</button>
            <br/>
            <br/>
            <button className="btn btn-secondary">full width button</button>
            
        </div>
    );
}

export default Welcome