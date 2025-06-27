import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {jwtDecode} from 'jwt-decode';

const GithubSuccess = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('token');

    if (token) {
      localStorage.setItem("authToken", token);
      try {
        const decoded = jwtDecode(token); // Automatically handles all safely
        localStorage.setItem("userName", decoded.name || "");
        localStorage.setItem("userID", decoded.id || "");
      } catch (e) {
        console.warn("JWT decode failed", e);
      }
      navigate('/');
    } else {
      navigate('/support/'); // if something fails
    }
  }, [navigate]);

  return <p>Logging you in via GitHub...</p>;
};

export default GithubSuccess;
