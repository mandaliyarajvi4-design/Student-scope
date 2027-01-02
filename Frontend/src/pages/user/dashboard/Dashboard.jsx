
import { useEffect, useState } from "react";
import axios from "axios";
import {
  ClipboardList,
  CheckCircle,
  BarChart3
} from "lucide-react";
import { Link } from "react-router-dom";

function Dashboard() {
  const [stats, setStats] = useState({
    totalSurveys: 0,
    publishedSurveys: 0,
    totalResponses: 0
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          "http://localhost:5000/api/user/dashboard",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setStats(response.data.stats || response.data);
      } catch (error) {
        console.error("Dashboard Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const cards = [
    {
      title: "Total Surveys",
      value: stats.totalSurveys,
      icon: ClipboardList
    },
    {
      title: "Published Surveys",
      value: stats.publishedSurveys,
      icon: CheckCircle
    },
    {
      title: "Total Responses",
      value: stats.totalResponses,
      icon: BarChart3
    }
  ];

  return (
    <div className="page-container">
      <h1>User Dashboard</h1>
      <p>Welcome to your Survey Creator Dashboard.</p>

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

      <Link to="/user/surveys/add" className="primary-btn">
        + Create New Survey
      </Link>
    </div>
  );
}

export default Dashboard;
