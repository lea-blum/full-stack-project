import { useEffect, useState } from "react";

import { FaBaby } from "react-icons/fa";
import { FaUserNurse } from "react-icons/fa6";
import { FaCalendarDays } from "react-icons/fa6";

import Card from "../components/Card";

import { getBabies } from "../api/babiesService";
import { getNurses } from "../api/nursesService";
import { getAppointments } from "../api/appointmentsService";

export default function Dashboard() {
  const [babiesCount, setBabiesCount] =
    useState(0);

  const [nursesCount, setNursesCount] =
    useState(0);

  const [appointmentsCount, setAppointmentsCount] =
    useState(0);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const babies =
        await getBabies();

      const nurses =
        await getNurses();

      const appointments =
        await getAppointments();

      setBabiesCount(
        babies.data.length
      );

      setNursesCount(
        nurses.data.length
      );

      setAppointmentsCount(
        appointments.data.length
      );
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>

      <div className="page-header">
        <h1>Dashboard</h1>
        <p>
          Welcome to Tipat Halav
        </p>
      </div>

      <div className="dashboard-grid">

        <Card
          title="Babies"
          value={babiesCount}
          icon={<FaBaby />}
        />

        <Card
          title="Nurses"
          value={nursesCount}
          icon={<FaUserNurse />}
        />

        <Card
          title="Appointments"
          value={appointmentsCount}
          icon={<FaCalendarDays />}
        />

      </div>

      <div className="welcome-card">
        <h2>
          👋 Welcome Back
        </h2>

        <p>
          Manage babies, nurses and appointments
          from one place.
        </p>
      </div>

    </div>
  );
}