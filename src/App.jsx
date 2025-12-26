import React, { useState } from "react";

const App = () => {
  const initialData = [
    { date: "2022-09-01", views: 100, article: "Article 1" },
    { date: "2023-09-01", views: 100, article: "Article 1" },
    { date: "2023-09-02", views: 150, article: "Article 2" },
    { date: "2023-09-02", views: 120, article: "Article 3" },
    { date: "2020-09-03", views: 200, article: "Article 4" },
  ];

  const [data, setData] = useState(initialData);

  const sortByDate = () => {
    const sorted = [...data].sort((a, b) => {
      return new Date(a.date) - new Date(b.date);
    });
    setData(sorted);
  };

  const sortByViews = () => {
    const sorted = [...data].sort((a, b) => {
      return b.views - a.views;
    });
    setData(sorted);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>Date and Views Table</h1>

      <div style={{ marginBottom: "20px" }}>
        <button onClick={sortByDate} style={{ marginRight: "10px" }}>
          Sort by Date
        </button>
        <button onClick={sortByViews}>Sort by Views</button>
      </div>

      <table style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={{ padding: "8px", textAlign: "left" }}>Date</th>
            <th style={{ padding: "8px", textAlign: "left" }}>Views</th>
            <th style={{ padding: "8px", textAlign: "left" }}>Article</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr key={index}>
              <td style={{ padding: "8px" }}>{item.date}</td>
              <td style={{ padding: "8px" }}>{item.views}</td>
              <td style={{ padding: "8px" }}>{item.article}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default App;
