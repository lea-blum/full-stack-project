import { useState } from "react";

import {
  useNavigate
} from "react-router-dom";

import {
  createAppointment
} from "../api/appointmentsService";

export default function AddAppointment() {

  const navigate =
    useNavigate();

  const [form,
    setForm] =
    useState({
      babyId: 0,
      nurseId: 0,
      date: "",
      status: "New",
      notes: ""
    });

  const submit =
    async (
      e: React.FormEvent
    ) => {

      e.preventDefault();

      await createAppointment(
        form
      );

      navigate(
        "/appointments"
      );
    };

  return (
    <div className="form-card">

      <h1>
        Add Appointment
      </h1>

      <form onSubmit={submit}>

        <input
          type="number"
          placeholder="Baby Id"
          onChange={(e) =>
            setForm({
              ...form,
              babyId:
              Number(
                e.target.value
              )
            })
          }
        />

        <input
          type="number"
          placeholder="Nurse Id"
          onChange={(e) =>
            setForm({
              ...form,
              nurseId:
              Number(
                e.target.value
              )
            })
          }
        />

        <input
          type="datetime-local"
          onChange={(e) =>
            setForm({
              ...form,
              date:
              e.target.value
            })
          }
        />

        <select
          onChange={(e) =>
            setForm({
              ...form,
              status:
              e.target.value
            })
          }
        >
          <option>
            New
          </option>

          <option>
            Approved
          </option>

          <option>
            Completed
          </option>

          <option>
            Cancelled
          </option>

        </select>

        <textarea
          placeholder="Notes"
          onChange={(e) =>
            setForm({
              ...form,
              notes:
              e.target.value
            })
          }
        />

        <button>
          Save
        </button>

      </form>

    </div>
  );
}