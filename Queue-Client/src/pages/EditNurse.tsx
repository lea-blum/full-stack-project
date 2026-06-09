import {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

import {
  getNurse,
  updateNurse,
} from "../api/nursesService";

export default function EditNurse() {

  const { id } =
    useParams();

  const navigate =
    useNavigate();

  const [form, setForm] =
    useState<any>(null);

  useEffect(() => {
    loadNurse();
  }, []);

  const loadNurse =
    async () => {

      const res =
        await getNurse(
          Number(id)
        );

      setForm(res.data);
    };

  const submit = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    await updateNurse(
      Number(id),
      form
    );

    navigate("/nurses");
  };

  if (!form)
    return <h2>Loading...</h2>;

  return (
    <div className="form-card">

      <h1>Edit Nurse</h1>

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
          value={form.role}
          onChange={(e) =>
            setForm({
              ...form,
              role:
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
          Update
        </button>

      </form>

    </div>
  );
}