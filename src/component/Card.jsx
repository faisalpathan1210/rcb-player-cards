import React from "react";

const Card = (props) => {
  return (
    <div className="card">

      {/* Left Side */}
      <div className="card-left">
        <img src={props.img} alt="Profile" />
      </div>

      {/* Right Side */}
      <div className="card-right">

        {/* Name */}
        <div className="card-name">
          <h2>
            {props.name} <span></span>
          </h2>
        </div>

        {/* Job */}
        <div className="card-job">
          <p>
            Cricketer from <a href="#">{props.country}</a>
          </p>
        </div>

        {/* Skills */}
        <div className="card-skills">
          <p>Skills:</p>

          <div className="skill-tags">
  {props.skill.map((item, index) => (
    <span key={index}>{item}</span>
  ))}
</div>
        </div>

        {/* Buttons */}
        <div className="card-buttons">
          <button className="primary-btn">
            Show Records
          </button>

          <button className="secondary-btn">
            View Profile
          </button>
        </div>

      </div>
    </div>
  );
};

export default Card;