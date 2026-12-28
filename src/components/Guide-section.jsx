// Guide-section.jsx
import teacherLeeImage from "../assets/images/teacher-lee.png";
import { guideList, guideText } from "../data/home";
import { SECTION_SHORT } from "../utils/item";
import "../styles/guide-section.css";

export default function GuideSection() {
  return (
    <section id="guide" className="guide-section page-width">
      <div>
        <h2 className="guide-section__title">{guideText.title}</h2>
        <p className="guide-section__description">{guideText.description}</p>
        <img
          className="guide-section__image pixel-image"
          src={teacherLeeImage}
          alt="학사모를 쓴 이선생"
          width="180"
          height="190"
        />
      </div>

      <table className="guide-section__table">
        <caption className="guide-section__file">{guideText.tableTitle}</caption>
        <thead>
          <tr>
            {guideText.columnNames.map((columnName) => (
              <th key={columnName} className="guide-section__column" scope="col">
                {columnName}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {guideList.map(({ id, name, whenMissing }) => (
            <tr key={id}>
              <th className="guide-section__cell guide-section__name" scope="row">
                {id}. {name}
              </th>
              <td className="guide-section__cell guide-section__meaning">
                {SECTION_SHORT[name]}
              </td>
              <td className="guide-section__cell guide-section__missing">
                {whenMissing}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
