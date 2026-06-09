import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createNurse } from "../api/nursesService";

export default function AddNurse() {

  const navigate =
    useNavigate();

  const [form, setForm] =
    useState({
      firstName: "",
      lastName: "",
      role: "",
      status: "Available",
    });

  const submit = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    await createNurse(form);

    navigate("/nurses");
  };

  return (
    <div className="form-card">

      <h1>Add Nurse</h1>

      <form onSubmit={submit}>

        <input
          placeholder="First Name"
          onChange={(e) =>
            setForm({
              ...form,
              firstName:
                e.target.value,
            })
          }
        />

        <input
          placeholder="Last Name"
          onChange={(e) =>
            setForm({
              ...form,
              lastName:
                e.target.value,
            })
          }
        />

        <input
          placeholder="Role"
          onChange={(e) =>
            setForm({
              ...form,
              role:
                e.target.value,
            })
          }
        />

        <select
          onChange={(e) =>
            setForm({
              ...form,
              status:
                e.target.value,
            })
          }
        >
          <option>
            Available
          </option>

          <option>
            Vacation
          </option>

          <option>
            Unavailable
          </option>

        </select>

        <button>
          Save
        </button>

      </form>

    </div>
  );
}