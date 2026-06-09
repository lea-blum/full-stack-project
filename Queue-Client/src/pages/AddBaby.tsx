import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createBaby } from "../api/babiesService";

export default function AddBaby() {

  const navigate = useNavigate();

  const [form, setForm] =
    useState({
      firstName: "",
      lastName: "",
      dateOfBirth: "",
      status: "Active",
    });

  const submit = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    await createBaby(form);

    navigate("/babies");
  };

  return (
    <div className="form-card">

      <h1>Add Baby</h1>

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
          type="date"
          onChange={(e) =>
            setForm({
              ...form,
              dateOfBirth:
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
            Active
          </option>

          <option>
            Inactive
          </option>

          <option>
            Transferred
          </option>

        </select>

        <button>
          Save
        </button>

      </form>

    </div>
  );
}