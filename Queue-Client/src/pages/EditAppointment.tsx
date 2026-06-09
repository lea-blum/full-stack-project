import {
  useEffect,
  useState
} from "react";

import {
  useNavigate,
  useParams
} from "react-router-dom";

import {
  getAppointment,
  updateAppointment
} from "../api/appointmentsService";

export default function EditAppointment() {

  const { id } =
    useParams();

  const navigate =
    useNavigate();

  const [form,
    setForm] =
    useState<any>(null);

  useEffect(() => {
    loadAppointment();
  }, []);

  const loadAppointment =
    async () => {

      const res =
        await getAppointment(
          Number(id)
        );

      setForm(
        res.data
      );
    };

  const submit =
    async (
      e: React.FormEvent
    ) => {

      e.preventDefault();

      await updateAppointment(
        Number(id),
        form
      );

      navigate(
        "/appointments"
      );
    };

  if (!form)
    return <h2>Loading...</h2>;

  return (
    <div className="form-card">

      <h1>
        Edit Appointment
      </h1>

      <form onSubmit={submit}>

        <input
          type="number"
          value={form.babyId}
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
          value={form.nurseId}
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
          value={
            form.date?.substring(
              0,
              16
            )
          }
          onChange={(e) =>
            setForm({
              ...form,
              date:
              e.target.value
            })
          }
        />

        <select
          value={form.status}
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
          value={form.notes}
          onChange={(e) =>
            setForm({
              ...form,
              notes:
              e.target.value
            })
          }
        />

        <button>
          Update
        </button>

      </form>

    </div>
  );
}