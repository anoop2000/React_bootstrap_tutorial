import React from "react";

function Toasts(){
    return(

        <div>
            <div className="toast show">
            <div className="toast-header">
                <strong className="me-auto">Info</strong>
            </div>
            <div className="toast-body">Simple Toast</div>
            </div>

            <br/>

            <div className="toast show bg-success text-white p-3">Success Toast</div>

            <br/>

            <div className="toast show bg-danger text-white p-3">Error Toast</div>

            <br/>

            <div className="toast show bg-warning text-dark p-3">Warning Toast</div>

            <br/>

            <div className="toast show shadow p-3">Shadow Toast</div>


        </div>
    )
}

export default Toasts