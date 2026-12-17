
import { Link } from "react-router-dom";
import { AlertCircle, Home } from "lucide-react";

const NotFound = () => {
  return (
    <div className="not-found-page">
      <AlertCircle size={70} />

      <h1>404</h1>

      <h2>Page Not Found</h2>

      <p>The page you are looking for doesn't exist.</p>

      <Link to="/" className="btn-primary">
        <Home size={18} />
        Back to Dashboard
      </Link>
    </div>
  );
};

export default NotFound;
