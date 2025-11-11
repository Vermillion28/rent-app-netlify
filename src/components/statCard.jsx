import React from 'react';
import style from '../styles/dashboard.module.css'

const StatCard = ({ title, value, trend, trendType = 'up' }) => {
  return (
    <div className={style.statCard}>
      <h3>{title}</h3>
      <div className="value">{value}</div>
      <div className={`trend ${trendType}`}>
        {trend}
      </div>
    </div>
  );
};

export default StatCard;