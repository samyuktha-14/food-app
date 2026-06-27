import { useState } from "react";

function Accordion({ title, items }) {
  const [show, setShow] = useState(false);

  return (
    <div>
      <div
        onClick={() => setShow(!show)}
        className="accordion-header"
      >
        <h3>{title}</h3>
      </div>

      {show &&
        items.map((item) => (
          <div key={item.card.info.id}>
            <h4>{item.card.info.name}</h4>

            <p>
              ₹{item.card.info.defaultPrice / 100}
            </p>
          </div>
        ))}
    </div>
  );
}

export default Accordion;