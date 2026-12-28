// List.jsx
import { Link } from "react-router-dom";
import { items } from "../data/items.js";

// 그림 칸 배경색 (id 순서)
const colors = [
  "#FFF0BD",
  "#EBE4FF",
  "#D9EEFF",
  "#FFE3EA",
  "#D5F6E6",
  "#FFE6D2",
  "#E3EAF3",
];

function List() {
  return (
    <main
      style={{
        maxWidth: 1120,
        margin: "0 auto",
        padding: 24,
        textAlign: "left",
      }}
    >
      <h1>캐릭터 고르기</h1>
      <p>
        도움받고 싶은 일을 골라 보세요. 캐릭터마다 어떤 일을 맡고 어떻게
        대답하는지 확인할 수 있어요.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: 28,
        }}
      >
        {items.map((item) => (
          <Link
            key={item.id}
            to={"/items/" + item.id}
            style={{ color: "inherit", textDecoration: "none" }}
          >
            {/* 색깔 칸 + 그림 (public/characters/번호.png) */}
            <div
              style={{
                background: colors[(item.id - 1) % colors.length],
                height: 220,
                borderRadius: 10,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <img
                src={item.imageUrl || "/characters/" + item.id + ".png"}
                alt={item.name}
                style={{ width: 160, imageRendering: "pixelated" }}
              />
            </div>

            <h3 style={{ marginBottom: 4 }}>
              {item.name} <small>{item.category.replace("#", "")}</small>
            </h3>
            <p style={{ marginTop: 0 }}>{item.description}</p>

            {/* 태그 */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {item.hashtags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    background: "#EFF3DF",
                    padding: "4px 10px",
                    borderRadius: 6,
                    fontSize: 13,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            <p
              style={{
                borderTop: "1px solid #ddd",
                paddingTop: 12,
                fontWeight: "bold",
              }}
            >
              자세히 보기
            </p>
          </Link>
        ))}

        {/* 준비 중 카드: 눌러도 아무 일이 없어요 */}
        <div
          style={{
            border: "2px dashed #aaa",
            borderRadius: 10,
            height: 220,
            alignSelf: "start",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <b>나만의 캐릭터 만들기</b>
          <span>Soon</span>
        </div>
      </div>
    </main>
  );
}

export default List;
