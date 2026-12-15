import Card from "./card.jsx";

export default function Favorites({ colo, favorites = [] }) {
  return (
    <>
      <h2
        style={{
          fontFamily: "on",
          color: colo,
          margin: "auto",
          width: "max-content",
          padding: "15px",
          display: "block",
          border: "2px solid currentColor",
          borderRadius: "50px",
        }}
      >
        Favs 💖 ({favorites.length})
      </h2>

      {favorites.length === 0 ? (
        <p style={{ textAlign: "center", marginTop: "25px" }}>
          مفيش حاجة في المفضلة لسه.
        </p>
      ) : (
        <div className="favs">
          {favorites.map((el) => (
            <Card
              key={`${el.type || "item"}-${el.id}`}
              id={el.id}
              title={el.title}
              img={el.img}
              release={el.release}
              vote={el.vote}
              overview={el.overview}
              type={el.type || "film"}
              colo={colo}
              isFavorite={true}
            />
          ))}
        </div>
      )}
    </>
  );
}
