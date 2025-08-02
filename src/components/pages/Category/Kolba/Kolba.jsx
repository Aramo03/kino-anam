import "./kolba.css";
import React, { useEffect } from "react";

export default function Kolba() {
  // const leaf1 = document.querySelector(".leaf_1");
  // const leaf2 = document.querySelector(".leaf_2");
  // const leaf3 = document.querySelector(".leaf_3");
  // const leaf4 = document.querySelector(".leaf_4");

  useEffect(() => {
    const leaf1 = document.querySelector(".leaf_1");

    if (leaf1) {
      setInterval(() => {
        leaf1.classList.add("leaf_animation1");
        // console.log("leaf1 added");

        setTimeout(() => {
          leaf1.classList.remove("leaf_animation1");
          // console.log("leaf1 removed");
        }, 9000);
      }, 36000);
    } else {
      // console.log("leaf_1 не найден!");
    }
  }, []);

  useEffect(() => {
    const leaf2 = document.querySelector(".leaf_2");

    if (leaf2) {
      setInterval(() => {
        leaf2.classList.add("leaf_animation2");
        // console.log("leaf2 added");

        setTimeout(() => {
          leaf2.classList.remove("leaf_animation2");
          // console.log("leaf2 removed");
        }, 18000);
      }, 36000);
    } else {
      // console.log("leaf_2 не найден!");
    }
  }, []);

  useEffect(() => {
    const leaf3 = document.querySelector(".leaf_3");

    if (leaf3) {
      setInterval(() => {
        leaf3.classList.add("leaf_animation3");
        // console.log("leaf3 added");

        setTimeout(() => {
          leaf3.classList.remove("leaf_animation3");
          // console.log("leaf3 removed");
        }, 27000);
      }, 36000);
    } else {
      // console.log("leaf_3 не найден!");
    }
  }, []);

  useEffect(() => {
    const leaf4 = document.querySelector(".leaf_4");

    if (leaf4) {
      setInterval(() => {
        leaf4.classList.add("leaf_animation4");
        // console.log("leaf4 added");

        setTimeout(() => {
          leaf4.classList.remove("leaf_animation4");
          // console.log("leaf4 removed");
        }, 36000);
      }, 36000);
    } else {
      // console.log("leaf_4 не найден!");
    }
  }, []);

  return (
    <div>
      <h1>Kolba</h1>
      <div className="kolba">
        <img
          className="kolba_img"
          src="./../../../assets/kolba/rose1.png"
          alt=""
        />
        <div className="kolba_leaves">
          <img
            className="leaf_1"
            src="./../../../assets/kolba/roseLeaf/leaf1.png"
            alt=""
          />
          <img
            className="leaf_2"
            src="./../../../assets/kolba/roseLeaf/leaf2.png"
            alt=""
          />
          <img
            className="leaf_3"
            src="./../../../assets/kolba/roseLeaf/leaf1.png"
            alt=""
          />
          <img
            className="leaf_4"
            src="./../../../assets/kolba/roseLeaf/leaf4.png"
            alt=""
          />
        </div>
      </div>
    </div>
  );
}
