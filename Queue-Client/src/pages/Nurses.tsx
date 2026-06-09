import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getNurses } from "../api/nursesService";

export default function Nurses() {
  const [nurses, setNurses] =
    useState<any[]>([]);

  useEffect(() => {
    loadNurses();
  }, []);

  const loadNurses = async () => {
    const res =
      await getNurses();

    setNurses(res.data);
  };

  return (
    <div>

      <div className="table-header">

        <h1>Nurses</h1>

        <Link
          to="/nurses/add"
          className="add-btn"
        >
          + Add Nurse
        </Link>

      </div>

      <table className="data-table">

        <thead>
          <tr>
            <th>Id</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Role</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>

        <tbody>

          {nurses.map((nurse) => (

            <tr key={nurse.id}>

              <td>{nurse.id}</td>

              <td>
                {nurse.firstName}
              </td>

              <td>
                {nurse.lastName}
              </td>

              <td>
                {nurse.role}
              </td>

              <td>
                {nurse.status}
              </td>

              <td>

                <Link
                  className="edit-btn"
                  to={`/nurses/edit/${nurse.id}`}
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