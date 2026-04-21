import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./Header";
import ListStagiaire from "./ListStagiaire";
import DetailStagiaire from "./DetailStagiaire";
import AddStagiaire from "./AddStagiaire";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<ListStagiaire />} />
        <Route path="/add" element={<AddStagiaire />} />
        <Route path="/:nom" element={<DetailStagiaire />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
