import React, { useState, useEffect } from 'react';

const IPLPointsTable = () => {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://my-json-server.typicode.com/FreSauce/json-ipl/data')
      .then(response => response.json())
      .then(data => {
        const sortedData = data.sort((a, b) => {
          const nrrA = parseFloat(a.NRR) || 0;
          const nrrB = parseFloat(b.NRR) || 0;
          return nrrA - nrrB;
        });
        setTeams(sortedData);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const styles = {
    container: {
      fontFamily: 'Arial, sans-serif',
      maxWidth: '900px',
      margin: '20px auto',
      padding: '20px',
      backgroundColor: '#f8f9fa',
      borderRadius: '8px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    },
    heading: {
      textAlign: 'center',
      color: '#333',
      marginBottom: '20px',
      fontSize: '24px',
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse',
      backgroundColor: 'white',
      borderRadius: '4px',
      overflow: 'hidden',
    },
    th: {
      backgroundColor: '#2c3e50',
      color: 'white',
      padding: '12px 15px',
      textAlign: 'center',
      fontWeight: 'bold',
      fontSize: '14px',
    },
    td: {
      padding: '10px 15px',
      textAlign: 'center',
      borderBottom: '1px solid #ddd',
      fontSize: '14px',
    },
    tdFirst: {
      textAlign: 'left',
      fontWeight: '500',
    },
    tr: {
      transition: 'background-color 0.2s',
    },
    trHover: {
      backgroundColor: '#f1f1f1',
    },
    loading: {
      textAlign: 'center',
      padding: '40px',
      color: '#666',
    },
    error: {
      textAlign: 'center',
      padding: '40px',
      color: '#e74c3c',
    },
  };

  if (loading) {
    return (
      <div style={styles.container}>
        <h1 style={styles.heading}>IPL 2022 Points Table</h1>
        <div style={styles.loading}>Loading data...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.container}>
        <h1 style={styles.heading}>IPL 2022 Points Table</h1>
        <div style={styles.error}>Error: {error}</div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>IPL 2022 Points Table</h1>
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={{ ...styles.th, textAlign: 'left', paddingLeft: '20px' }}>Team</th>
            <th style={styles.th}>Matches</th>
            <th style={styles.th}>Won</th>
            <th style={styles.th}>Lost</th>
            <th style={styles.th}>Tied</th>
            <th style={styles.th}>NR</th>
            <th style={styles.th}>Points</th>
            <th style={styles.th}>NRR</th>
          </tr>
        </thead>
        <tbody>
          {teams.map((team, index) => (
            <tr key={index} style={styles.tr}>
              <td style={{ ...styles.td, ...styles.tdFirst, paddingLeft: '20px' }}>
                {team.Team}
              </td>
              <td style={styles.td}>{team.Matches}</td>
              <td style={styles.td}>{team.Won}</td>
              <td style={styles.td}>{team.Lost}</td>
              <td style={styles.td}>{team.Tied}</td>
              <td style={styles.td}>{team.NR}</td>
              <td style={{ ...styles.td, fontWeight: 'bold', color: '#2c3e50' }}>
                {team.Points}
              </td>
              <td style={{ ...styles.td, fontWeight: 'bold' }}>{team.NRR}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default IPLPointsTable;