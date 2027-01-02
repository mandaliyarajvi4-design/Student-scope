
import { useEffect, useState } from "react";
import axios from "axios";
import {
  Users,
  ClipboardList,
  BarChart3
} from "lucide-react";

function Dashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalSurveys: 0,
    totalResponses: 0
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          "http://localhost:5000/api/admin/dashboard",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setStats(response.data.stats || response.data);
      } catch (error) {
        console.error("Dashboard error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const cards = [
    {
      title: "Total Users",
      value: stats.totalUsers,
      icon: Users
    },
    {
      title: "Total Surveys",
      value: stats.totalSurveys,
      icon: ClipboardList
    },
    {
      title: "Total Responses",
      value: stats.totalResponses,
      icon: BarChart3
    }
  ];

  return (
    <div className="admin-dashboard">
      <h1>Super Admin Dashboard</h1>
      <p>Welcome to Survey Generator Admin Panel.</p>

      <div className="stats-grid">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div className="stat-card" key={card.title}>
              <Icon size={35} color="#2563eb" />
              <h3>{card.title}</h3>
              <h2>{loading ? "..." : card.value}</h2>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Dashboard;
