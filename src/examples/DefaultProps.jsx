// ============================================
// 7-ТЕМА: DEFAULT PROPS — демек маани берүү
// ============================================
//
// Эгер prop берилбей калса, ал "undefined" болот.
// Демек маани коюунун 2 жолу бар:

// ✅ 1-жол (заманбап, көбүрөөк колдонулат):
//    функциянын параметринде түз эле "= маани" деп жазабыз
function ButtonV1({ variant = "primary", children }) {
  return <button className={`btn ${variant}`}>{children}</button>;
}

// 2-жол (эски стиль) — .defaultProps
function ButtonV2({ variant, children }) {
  return <button className={`btn ${variant}`}>{children}</button>;
}
ButtonV2.defaultProps = {
  variant: "secondary",
};

export default function Demo07() {
  return (
    <div>
      <p style={{ fontWeight: "bold" }}>1-жол — параметрде демейки маани:</p>
      <ButtonV1>variant берилген жок → primary болот</ButtonV1>
      <ButtonV1 variant="danger">variant="danger" берилди</ButtonV1>

      <p style={{ fontWeight: "bold", marginTop: 16 }}>
        2-жол — .defaultProps (эски стиль):
      </p>
      <ButtonV2>variant берилген жок → secondary болот</ButtonV2>
    </div>
  );
}

// 💬 Класста айтылчу сөз:
// "Азыркы код базаларда 1-жол (= 'primary') көбүрөөк колдонулат,
//  бирок эски долбоорлордо .defaultProps дагы кездешет — экөөнү тааный
//  билиш керек."