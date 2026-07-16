import { Route, Routes } from "react-router-dom";
import { NavBar } from "./components/NavBar";
import { Dashboard } from "./pages/Dashboard";
import { Tasks } from "./pages/Tasks";
import { Rewards } from "./pages/Rewards";
import { Collectables } from "./pages/Collectables";
import { Receptacles } from "./pages/Receptacles";
import { Treasures } from "./pages/Treasures";

function App() {
  return (
    <div className="min-h-screen">
      <NavBar />
      <main className="mx-auto max-w-5xl p-6">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/rewards" element={<Rewards />} />
          <Route path="/collectables" element={<Collectables />} />
          <Route path="/receptacles" element={<Receptacles />} />
          <Route path="/treasures" element={<Treasures />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
