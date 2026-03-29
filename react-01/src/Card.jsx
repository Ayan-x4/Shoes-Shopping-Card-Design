import React from "react";

const Card = (props) => {

  
  
  return (
    <div className="container">
      <div className="part1">
        <div className="card1">
          <img
            src={props.Pimage}
            alt="Random Image"
          />
        </div>
        <div className="card2">
          <img
            src={props.tb}
            alt="Random Image"
          />
          <img
            src={props.tb1}
            alt="Random Image"
          />
          <img
            src={props.tb2}
            alt="Random Image"
          />
          <img
            src={props.tb3}
            alt="Random Image"
          />
          <img
            src={props.tb4}
            alt="Random Image"
          />
        </div>
        <div className="card3">
          <h3>{props.productname}</h3>
          <button className="btn">{props.productcategory}</button>
        </div>
        <div className="card4">
          <h4>
            ₹{props.Pprice}{" "}
            <span style={{ textDecoration: "line-through" }}>₹{props.olprice}</span>
          </h4>
          <button className="btn">Buy Now</button>
        </div>
      </div>
    </div>
  );
};

export default Card;
