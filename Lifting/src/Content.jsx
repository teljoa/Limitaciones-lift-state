import React, { useContext } from "react";
import { UserContext } from "./userContext";

function Content() {
  const { setUser } = useContext(UserContext);

  return (
    <div>
      <input
        type="text"
        placeholder="Escribe tu nombre..."
        onChange={(e) => setUser(e.target.value)}
        style={{
          padding: "8px",
          fontSize: "16px",
          marginTop: "10px",
          borderRadius: "4px",
        }}
      />
    </div>
  );
}

export default Content;