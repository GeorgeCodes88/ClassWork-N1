import React, { useEffect, useState } from "react";

const User = ({ user }) => {
  console.log("User Component");
  return (
    <div
      className="user-block"
      style={{ borderBottom: "2px solid #fff", margin: "1em" }}
    >
      <ul>
        <li>Name: {user.name}</li>
        <li>Username: {user.username}</li>
        <li>Email: {user.email}</li>
        <li>Phone: {user.phone}</li>
      </ul>
    </div>
  );
};

const UsersList = ({ usersData }) => {
  console.log("UsersList Component");

  useEffect(() => {
    console.log("UsersList Mount");

    return () => {
      console.log("UsersList UnMount");
    };
  }, []);

  return usersData.map((user) => {
    return <User key={user.id} user={user} />;
  });
};

const App = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    async function getUsers() {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );
      await new Promise((res) => setTimeout(res, 3000)); // fake blocker for API
      const data = await response.json();
      setUsers(data);
      setLoading(false);
    }

    getUsers();
  }, []);

  const handleClick = () => {
    setVisible(!visible);
  };

  if (loading) {
    return <p>App component is loading ...</p>;
  } else {
    return (
      <>
        <button onClick={() => handleClick()}>
          {visible ? "დამალვა" : "ჩვენება"}
        </button>
        {visible && <UsersList usersData={users} />}
      </>
    );
  }
};

export default App;
