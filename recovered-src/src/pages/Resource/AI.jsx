import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const AI = () => {
  const location = useLocation();

  useEffect(() => {
    const destination = location.search
      ? `${window.location.origin}${location.search}`
      : window.location.origin;
    window.location.replace(destination);
  }, [location.search]);

  return null;
};

export default AI;
