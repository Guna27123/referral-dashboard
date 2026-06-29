import "./App.css";
import Header from "./components/Header/Header";
import StatsCard from "./components/StatsCard/StatsCard";
import ReferralSummary from "./components/ReferralSummary/ReferralSummary";
import statsData from "./data/statsData";
import ReferralLinks from "./components/ReferralLinks/ReferralLinks";
import ReferralTable from "./components/ReferralTable/ReferralTable";
import Footer from "./components/Footer/Footer";
import DashboardHeader from "./components/DashboardHeader/DashboardHeader";

function App() {
  return (
    <div className="app">
      <Header />
      <DashboardHeader />

      <main className="dashboard">
        <div className="stats-grid">
          {statsData.map((card) => (
            <StatsCard
              key={card.id}
              icon={card.icon}
              value={card.value}
              title={card.title}
            />
          ))}
        </div>
        

        <ReferralSummary />
        <ReferralLinks />
        <ReferralTable />
        <Footer />
      </main>
    </div>
  );
}

export default App;