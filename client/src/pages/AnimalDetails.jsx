import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api";

function Badge({ safety }) {
  if (!safety) return null;

  if (safety.status === "UNSAFE") return <span className="badge red">{safety.label}</span>;
  if (safety.status === "SAFE") return <span className="badge green">{safety.label}</span>;
  return <span className="badge gray">{safety.label}</span>;
}

export default function AnimalDetails() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  async function load() {
    const res = await api.get(`/animals/${id}`);
    setData(res.data);
  }

  useEffect(() => {
    load().catch((e) => setError(e.response?.data?.error || e.message));
  }, [id]);

  return (
    <div className="section">
      <h1>Animal Details</h1>

      {error ? <div className="alert red">{error}</div> : null}

      <div className="card">
        <h2>Animal #{id}</h2>
        {data ? (
          <>
            <div className="small">
              Farmer: {data.animal.farmer_name} | Location: {data.animal.farmer_location} | Phone:
              {" "}{data.animal.farmer_phone}
            </div>
            <div style={{ marginTop: 10 }}>
              <Badge safety={data.safety} />
            </div>

            <div style={{ marginTop: 12 }} className="small">
              Type: {data.animal.type} | Age: {data.animal.age} years | Weight: {data.animal.weight} kg
            </div>
          </>
        ) : (
          <div className="small">Loading...</div>
        )}
      </div>

      <div className="card">
        <h2>Latest Drug Usage</h2>
        {data && data.latestUsage ? (
          <table className="table">
            <tbody>
              <tr>
                <th>Antibiotic</th>
                <td>{data.latestUsage.antibiotic_name}</td>
              </tr>
              <tr>
                <th>Dose</th>
                <td>{data.latestUsage.dose}</td>
              </tr>
              <tr>
                <th>Date Given</th>
                <td>{String(data.latestUsage.date_given).slice(0, 10)}</td>
              </tr>
              <tr>
                <th>Safe Date</th>
                <td>{String(data.latestUsage.safe_date).slice(0, 10)}</td>
              </tr>
              <tr>
                <th>Withdrawal Days</th>
                <td>{data.latestUsage.withdrawal_days}</td>
              </tr>
              <tr>
                <th>MRL</th>
                <td>{data.latestUsage.mrl_value}</td>
              </tr>
            </tbody>
          </table>
        ) : (
          <div className="small">No drug usage recorded yet for this animal.</div>
        )}
      </div>
    </div>
  );
}
