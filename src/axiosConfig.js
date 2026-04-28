import axios from "axios";

const instance = axios.create({
  baseURL: "https://node.rxchartsquare.com/",
});

export default instance;
