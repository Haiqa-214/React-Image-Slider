import React from "react";
import Index from "./Components/Index";
function App() {
  return (
    <>
      <Index url={"https://picsum.photos/v2/list?"} page={1} limit={20} />
    </>
  );
}

export default App;
