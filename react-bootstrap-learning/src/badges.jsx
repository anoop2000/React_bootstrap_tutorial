
import React from "react";

function Badges(){
    return(
        <div>
            <h4>Notifications <span className="badge bg-primary">4</span></h4>
            <span className="badge bg-success">Success</span>

            <span className="badge bg-danger">Error</span>

            <span className="badge bg-warning text-dark">Warning</span>

            <span className="badge rounded-pill bg-info">Pill Badge</span>

        </div>
    )
}

export default Badges