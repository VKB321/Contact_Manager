const config = {
  // default to port 3000 which the server .env uses; override with REACT_APP_API_URL
  apiUrl: process.env.REACT_APP_API_URL || 'http://localhost:3000',
};

export default config;
