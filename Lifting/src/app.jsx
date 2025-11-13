import React from "react";
import { UserProvider } from "./userContext";
import Header from "./Header";
import Content from "./Content";
import Footer from "./Footer";

function App() {
  return (
    <UserProvider>
      <div style={{ fontFamily: "Arial", textAlign: "center", padding: "20px" }}>
        <Header />
        <Content />
        <Footer />
      </div>
    </UserProvider>
  );
}

export default App;