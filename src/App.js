import { useState } from "react";
import "./components/Navbar.jsx"
import Demo01 from "./examples/JonokoyKomponent.jsx";
import Demo02 from "./examples/PropssuzProblema.jsx";
import Demo03 from "./examples/PropsNegizderi.jsx";
import Demo04 from "./examples/Destrukturizatsiya.jsx";
import Demo05 from "./examples/ChildrenProp.jsx";
import Demo06 from "./examples/PropsOkuluatGana.jsx";
import Demo07 from "./examples/DefaultProps.jsx";
import Demo08 from "./examples/ToluKMisal.jsx";


const tabs = [
  { id: "01", label: "1. Компонент", Component: Demo01 },
  { id: "02", label: "2. Props жок болсо?", Component: Demo02 },
  { id: "03", label: "3. Props негиздери", Component: Demo03 },
  { id: "04", label: "4. Деструктуризация", Component: Demo04 },
  { id: "05", label: "5. children", Component: Demo05 },
  { id: "06", label: "6. Props өзгөрбөйт", Component: Demo06 },
  { id: "07", label: "7. defaultProps", Component: Demo07 },
  { id: "08", label: "8. Толук мисал", Component: Demo08 },
];

export default function App() {
  const [activeId, setActiveId] = useState("01");
  const active = tabs.find((t) => t.id === activeId);
  const ActiveComponent = active.Component;

  return (
    <div className="app-shell">
      <h1>Компоненттер жана Props</h1>
      <p className="subtitle">
        Ар бир баскычка басып, тиешелүү файлды (src/examples/) VS Code'до
        ачып, кодду бирге окуп чыгыңыз.
      </p>

      <div className="tabs">
        {tabs.map((t) => (
          <button
            key={t.id}
            className={t.id === activeId ? "active" : ""}
            onClick={() => setActiveId(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="demo-box">
        <ActiveComponent />
      </div>
    </div>
  );
}