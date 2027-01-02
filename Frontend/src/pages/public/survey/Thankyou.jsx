
import { Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";

function ThankYou() {
  return (
    <div className="thankyou-container">
      <CheckCircle size={65} color="green" />

      <h1>Thank You!</h1>

      <p>Your survey response has been submitted successfully.</p>

      <Link to="/" className="primary-btn">
        Back to Home
      </Link>
    </div>
  );
}

export default ThankYou;
