// ============================================
// 4-ТЕМА: ДЕСТРУКТУРИЗАЦИЯ — props.xxx дегендин ыңгайлуу жолу
// ============================================

// ❌ Узунураак жол (ар дайым "props." деп жазуу керек):
function WelcomeUzun(props) {
  return (
    <h1>
      Салам, {props.name}! Сен {props.age} жаштасың.
    </h1>
  );
}

// ✅ Ыңгайлуу жол (деструктуризация) — { } ичине props аттарын жазабыз:
function WelcomeKyska({ name, age }) {
  return (
    <h1>
      Салам, {name}! Сен {age} жаштасың.
    </h1>
  );
}

export default function Demo04() {
  return (
    <div>
      <p style={{ fontWeight: "bold" }}>Узун жол:</p>
      <WelcomeUzun name="Айгерим" age={20} />

      <p style={{ fontWeight: "bold", marginTop: 16 }}>Кыска жол (адатта ушуну колдонобуз):</p>
      <WelcomeKyska name="Айгерим" age={20} />
    </div>
  );
}
