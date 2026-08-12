// ============================================
// 5-ТЕМА: children PROP — компоненттин "ичине" нерсе салуу
// ============================================
//
// Компонентти ЖАБЫК тег эмес, АЧЫК-ЖАБЫК тег катары колдонсок:
//   <Card> ...бул жерде эмне жазылса... </Card>
// ...анда ичине жазылган баары props.children аркылуу келет.

function Card({ children }) {
  return <div className="card">{children}</div>;
}

function Button({ children }) {
  return <button className="btn primary">{children}</button>;
}

export default function Demo05() {
  return (
    <div>
      <Card>
        <p>Бул — Card'дын ичине салынган жөнөкөй текст.</p>
      </Card>

      <Card>
        <h3>Башка Card</h3>
        <p>Бул жолу башка нерсе салынды — ошол эле Card компоненти!</p>
      </Card>

      {/* Button'дун ичине ар башка нерсе салабыз: */}
      <Button>Сактоо</Button>
      <Button>❤️ Лайк</Button>
      <Button>
        <b>Өчүрүү</b>
      </Button>
    </div>
  );
}

