import axios from "axios";

const testBackend = async () => {
  const response = await axios.get("http://localhost:8000/");
  return response;
};
testBackend();
