import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import {
  getAppointments
} from "../api/appointmentsService";

export default function Appointments() {

  const [appointments,
    setAppointments] =
    useState<any[]>([]);

  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments =
    async () => {

      const res =
        await getAppointments();

      setAppointments(
        res.data
      );
    };

  return (
    <div>

      <div className="table-header">

        <h1>
          Appointments
        </h1>

        <Link
          to="/appointments/add"
          className="add-btn"
        >
          + Add Appointment
        </Link>

      </div>

      <table className="data-table">

        <thead>
          <tr>
            <th>Id</th>
            <th>Baby Id</th>
            <th>Nurse Id</th>
            <th>Date</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>

        <tbody>

          {appointments.map(a => (

            <tr key={a.id}>

              <td>{a.id}</td>

              <td>{a.babyId}</td>

              <td>{a.nurseId}</td>

              <td>
                {new Date(
                  a.date
                ).toLocaleString()}
              </td>

              <td>{a.status}</td>

              <td>

                <Link
                  className="edit-btn"
                  to={`/appointments/edit/${a.id}`}
                >
                  Edit
                </Link>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}