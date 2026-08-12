// ============================================
// 8-ТЕМА: ТОЛУК МИСАЛ — массивден карточкаларды чыгаруу
// ============================================
//
// Мурунку бардык темаларды бириктирген практикалык мисал:
// БИР ГАНА FeatureCard компоненти жазылды, бирок ар кандай
// маалымат менен КАЙРА-КАЙРА колдонулуп жатат.

function FeatureCard({ icon, title, description }) {
  return (
    <div className="feature-card">
      <span>{icon}</span>
      <h3 style={{ margin: "8px 0 4px" }}>{title}</h3>
      <p style={{ margin: 0, color: "#666" }}>{description}</p>
    </div>
  );
}

const features = [
  { icon: "🚀", title: "Тез", description: "Абдан тез иштейт" },
  { icon: "🔒", title: "Коопсуз", description: "Маалымат корголгон" },
  { icon: "💡", title: "Жеңил", description: "Түшүнүүгө оңой" },
];

export default function Demo08() {
  return (
    <div>
      <p style={{ color: "#666", marginBottom: 12 }}>
        Массивдин узундугун (features.length) өзгөртүп көрүңүз — карточкалар
        саны автоматтык өзгөрөт. Код өзгөрбөйт, маалымат гана өзгөрөт!
      </p>
      {features.map((f) => (
        // "key" — тизме элементине керек болгон уникалдуу идентификатор.
        // Толук эмнеге керек экенин 6-сабакта (Тизмелер жана key) өтөбүз.
        <FeatureCard
          key={f.title}
          icon={f.icon}
          title={f.title}
          description={f.description}
        />
      ))}
    </div>
  );
}

