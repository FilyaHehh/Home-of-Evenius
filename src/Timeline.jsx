import React, { useState } from "react";

const years = ["1701", "1707", "1781", "1789"];

export default function Timeline() {
  const [activeYear, setActiveYear] = useState("1701");

  return (
    <>
      <div className="years" aria-label="Выбор года">
        {years.map((year) => (
          <button
            key={year}
            type="button"
            className={activeYear === year ? "is-active" : ""}
            aria-pressed={activeYear === year}
            onClick={() => setActiveYear(year)}
          >
            {year}
          </button>
        ))}
      </div>
      <div className="tl-text" aria-live="polite">
        <p>
          На рубеже XVII — XVIII веков в России был создан Апте́карский прика́з,
          в ведении которого находились аптекари, доктора и лекари, служители
          и всё, что имело отношение к медицине. Практически тогда же под
          началом Аптекарского приказа возникли аптекарские огороды для
          выращивания лекарственных трав.
        </p>
        <p>
          В 1701 году Указом Петра I в России были открыты первые частные
          аптеки, а в 1707 году создана Аптекарская канцелярия. Затем, в 1789
          году был принят Аптекарский устав, который сохранился без изменений
          до 1857 года, когда он вошел в Свод законов Российской империи. А в
          1781 году в Нижнем Новгороде открылась Первая аптека - одиннадцатая
          вольная аптека в России.
        </p>
      </div>
    </>
  );
}
