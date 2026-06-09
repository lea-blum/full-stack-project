import {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

import {
  getBaby,
  updateBaby,
} from "../api/babiesService";

export default function EditBaby() {

  const { id } =
    useParams();

  const navigate =
    useNavigate();

  const [form, setForm] =
    useState<any>(null);

  useEffect(() => {
    loadBaby();
  }, []);

  const loadBaby =
    async () => {

      const res =
        await getBaby(
          Number(id)
        );

      setForm(res.data);
    };

  const submit = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    await updateBaby(
      Number(id),
      form
    );

    navigate("/babies");
  };

  if (!form)
    return <h2>Loading...</h2>;

  return (
    <div className="form-card">

      <h1>Edit Baby</h1>

      <form onSubmit={submit}>

        <input
          value={form.firstName}
          onChange={(e) =>
            setForm({
              ...form,
              firstName:
                e.target.value,
            })
          }
        />

        <input
          value={form.lastName}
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
          value={
            form.dateOfBirth?.substring(
              0,
              10
            )
          }
          onChange={(e) =>
            setForm({
              ...form,
              dateOfBirth:
                e.target.value,
            })
          }
        />

        <select
          value={form.status}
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
          Update
        </button>

      </form>

    </div>
  );
}