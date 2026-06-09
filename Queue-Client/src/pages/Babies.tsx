import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getBabies } from "../api/babiesService";

export default function Babies() {
  const [babies, setBabies] = useState<any[]>([]);

  useEffect(() => {
    loadBabies();
  }, []);

  const loadBabies = async () => {
    const res = await getBabies();
    setBabies(res.data);
  };

  return (
    <div>

      <div className="table-header">
        <h1>Babies</h1>

        <Link
          className="add-btn"
          to="/babies/add"
        >
          + Add Baby
        </Link>
      </div>

      <table className="data-table">

        <thead>
          <tr>
            <th>Id</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Date Of Birth</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {babies.map((baby) => (

            <tr key={baby.id}>

              <td>{baby.id}</td>

              <td>{baby.firstName}</td>

              <td>{baby.lastName}</td>

              <td>
                {new Date(
                  baby.dateOfBirth
                ).toLocaleDateString()}
              </td>

              <td>{baby.status}</td>

              <td>

                <Link
                  className="edit-btn"
                  to={`/babies/edit/${baby.id}`}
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