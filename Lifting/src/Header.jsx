import React, { useContext } from "react";
import { UserContext } from "./userContext";

function Header() {
  const { user } = useContext(UserContext);
  return <h1>Bienvenido, {user}</h1>;
}

export default Header;