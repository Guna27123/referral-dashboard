import "./ReferralSummary.css";

function ReferralSummary() {
  return (
    <section className="summary-section">
      <div className="summary-card">

        <div className="summary-item">
          <h4>Service</h4>
          <p>Google Workspace</p>
        </div>

        <div className="summary-divider"></div>

        <div className="summary-item">
          <h4>Your Referrals</h4>
          <p>08</p>
        </div>

        <div className="summary-divider"></div>

        <div className="summary-item">
          <h4>Active Referrals</h4>
          <p>06</p>
        </div>

        <div className="summary-divider"></div>

        <div className="summary-item">
          <h4>Total Ref. Earnings</h4>
          <p>$258.00</p>
        </div>

      </div>
    </section>
  );
}

export default ReferralSummary;