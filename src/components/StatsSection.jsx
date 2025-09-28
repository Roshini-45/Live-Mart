import React from "react";

const StatsSection = () => {
  const stats = [
    {
      number: "10,000+",
      label: "Products Available",
      color: "white"
    },
    {
      number: "99.2%",
      label: "AI Accuracy",
      color: "purple"
    },
    {
      number: "5,000+",
      label: "Satisfied Clients",
      color: "white"
    }
  ];

  return (
    <section className="stats-section">
      <div className="stats-container">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className={`stat-number ${stat.color}`}>
              {stat.number}
            </div>
            <div className="stat-label">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsSection;
