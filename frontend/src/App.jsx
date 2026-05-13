import { useEffect, useState } from "react";
import axios from "axios";

console.log("APP -> File loaded");

export default function App() {

  console.log("APP -> Component rendering");

  const [users, setUsers] = useState([]);

  const [name, setName] = useState("");

  const [from, setFrom] = useState("");

  const [to, setTo] = useState("");

  const [searchName, setSearchName] = useState("");

  const [friends, setFriends] = useState([]);


  // FETCH USERS
  const fetchUsers = async () => {

    console.log("FETCH USERS -> Starting");

    try {

      const res = await axios.get(
        "http://localhost:8000/api/users"
      );

      console.log("FETCH USERS -> Response", res.data);

      setUsers(res.data);

    } catch (error) {

      console.log("FETCH USERS ERROR ->", error);
    }
  };


  // ADD USER
  const addUser = async () => {

    console.log("ADD USER -> Button clicked");

    if (!name) {
      alert("Enter name");
      return;
    }

    try {

      const res = await axios.post(
        "http://localhost:8000/api/add-user",
        {
          name,
        }
      );

      console.log("ADD USER -> Response", res.data);

      setName("");

      fetchUsers();

    } catch (error) {

      console.log("ADD USER ERROR ->", error);
    }
  };


  // ADD FRIEND
  const addFriend = async () => {

    console.log("ADD FRIEND -> Button clicked");

    try {

      const res = await axios.post(
        "http://localhost:8000/api/add-friend",
        {
          from,
          to,
        }
      );

      console.log("ADD FRIEND -> Response", res.data);

      alert("Friend Added ✅");

      setFrom("");
      setTo("");

    } catch (error) {

      console.log("ADD FRIEND ERROR ->", error);
    }
  };


  // GET FRIENDS
  const getFriends = async () => {

    console.log("GET FRIENDS -> Starting");

    try {

      const res = await axios.get(
        `http://localhost:8000/api/friends/${searchName}`
      );

      console.log("GET FRIENDS -> Response", res.data);

      setFriends(res.data);

    } catch (error) {

      console.log("GET FRIENDS ERROR ->", error);
    }
  };


  useEffect(() => {

    console.log("USE EFFECT -> Fetching users");

    fetchUsers();

  }, []);


  return (
    <div className="container">

      <h1>Neo4j Social Network </h1>

      {/* ADD USER */}
      <div className="card">

        <h2>Add User</h2>

        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button onClick={addUser}>
          Add User
        </button>

      </div>


      {/* USERS */}
      <div className="card">

        <h2>Users</h2>

        <ul>
          {users.map((user, index) => (
            <li key={index}>
              {user.name}
            </li>
          ))}
        </ul>

      </div>


      {/* ADD FRIEND */}
      <div className="card">

        <h2>Add Friend</h2>

        <input
          type="text"
          placeholder="From"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
        />

        <input
          type="text"
          placeholder="To"
          value={to}
          onChange={(e) => setTo(e.target.value)}
        />

        <button onClick={addFriend}>
          Connect
        </button>

      </div>


      {/* GET FRIENDS */}
      <div className="card">

        <h2>Get Friends</h2>

        <input
          type="text"
          placeholder="Enter user name"
          value={searchName}
          onChange={(e) =>
            setSearchName(e.target.value)
          }
        />

        <button onClick={getFriends}>
          Search
        </button>

        <ul>
          {friends.map((friend, index) => (
            <li key={index}>
              {friend.name}
            </li>
          ))}
        </ul>

      </div>

    </div>
  );
}