import "./ReferralLinks.css";
import { ToastContainer, toast } from "react-toastify";
import { FaCopy } from "react-icons/fa";

function ReferralLinks() {
  const referralLink =
    "https://gobusiness.com/ref/GUNA123";

  const referralCode = "GUNA123";

  const copyText = (text) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied!");
  };

  return (
    <>
      <section className="referral-links">

        {/* Referral Link */}

        <div className="link-card">

          <h3>Your Referral Link</h3>

          <div className="copy-box">

            <span>{referralLink}</span>

            <button
              onClick={() => copyText(referralLink)}
            >
              <FaCopy />
              Copy
            </button>

          </div>

        </div>

        {/* Referral Code */}

        <div className="link-card">

          <h3>Your Referral Code</h3>

          <div className="copy-box">

            <span>{referralCode}</span>

            <button
              onClick={() => copyText(referralCode)}
            >
              <FaCopy />
              Copy
            </button>

          </div>

        </div>

      </section>

      <ToastContainer
        position="top-right"
        autoClose={1500}
      />
    </>
  );
}

export default ReferralLinks;