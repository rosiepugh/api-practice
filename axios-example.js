import axios from "axios";
async function getUsers() {
  const { data } = await axios.get("https://jsonplaceholder.typicode.com/users");
  data.forEach((u) => console.log(u.name));
}
getUsers();
