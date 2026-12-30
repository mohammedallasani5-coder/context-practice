import React, { useContext } from "react";
import UseContext from "./component/UseContext";

function MyInput() {
  const user = useContext(UseContext);

  console.log(user.name);
  console.log(user.email);
  console.log(user.age);
  return (
    <div>
      <h1>{user.name}</h1>
      <h1>{user.email}</h1>
      <h1>{user.age}</h1>
    </div>
  );
}

export default MyInput;
