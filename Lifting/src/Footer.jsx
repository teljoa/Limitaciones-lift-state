import React, { useContext } from "react";
import { UserContext } from "./userContext";

function Footer() {
  const { user } = useContext(UserContext);
  return <p>Usuario actual: {user}</p>;
}

export default Footer;