import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div>
     <p>Page not found</p>;
     <Link to="/">Back to all expenses</Link>
  </div>
  );
 
  
}

export default NotFound;