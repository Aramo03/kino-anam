import React from "react";
import "./loading.css";
export default function Loading() {
  return (
    <div className="loader" >
      <div className="loader_container"  style={{ "--quantity": 18 }}>
        <div className="item_1" style={{ "--position": 0 }}>
          <img className="loader_1" src="./assets/loading/loader1.png" alt="" />
        </div>
        <div className="item_1" style={{ "--position": 1 }}>
          <img className="loader_2" src="./assets/loading/loader2.png" alt="" />
        </div>
      </div>
    </div>
  );
}
