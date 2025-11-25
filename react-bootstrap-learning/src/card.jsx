import React from "react";

function Card(){
    return (
        <div>
        <div className="card p-3">
        <h4>Simple Card</h4>
        <p>This is a basic card.</p>
        </div>

        <br />

        <div className="card text-white bg-primary p-3">
        <h4>Colored Card</h4>
        <p>Primary background</p>
        </div>

        <br />

        <div className="card" style={{ width: "20rem" }}>
        <img src="https://picsum.photos/200" className="card-img-top" alt="" />
        <div className="card-body">
            <h5>Card with Image</h5>
            <p>Image + content</p>
        </div>
        </div>

        <br />

        <div className="card border-success p-1">
        <h5>Bordered Card</h5>
        <p>Success border</p>
        </div>

        <br />

        <div className="card shadow p-3">
        <h5>Shadow Card</h5>
        <p>Used often in dashboards</p>
        </div>
</div>
    )
}

export default Card