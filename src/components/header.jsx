import React from 'react';
import style from '../styles/header.module.css'

const Header = ({ title, buttonText, onButtonClick, icon }) => {
  return (
    <div className={style.header}>
      <h1>{icon} {title}</h1>
      {buttonText && (
        <button className="btn btn-primary" onClick={onButtonClick}>
          {buttonText}
        </button>
      )}
    </div>
  );
};

export default Header;