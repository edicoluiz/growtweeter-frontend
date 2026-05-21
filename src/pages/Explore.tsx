import { DefaultLayoutStyled } from "../configs/layout/DefaultLayoutStyled";

export function Explore() {
  const assuntos = [
    {
      categoria: "Esportes · Há 45 min",
      titulo: "Assunto sobre esportes",
    },
    {
      categoria: "Assunto do Momento em Brasil",
      titulo: "Assunto do Momento",
    },
    {
      categoria: "Música · Assunto do Momento",
      titulo: "Assunto sobre Música",
    },
    {
      categoria: "Cinema · Assunto do Momento",
      titulo: "Assunto sobre Filmes e Cinema",
    },
  ];

  return (
    <DefaultLayoutStyled>
      <div
        style={{
          width: "100%",
          maxWidth: 620,
          background: "#fff",
          minHeight: "100vh",
          borderLeft: "1px solid #ddd",
          borderRight: "1px solid #ddd",
        }}
      >
        <div
          style={{
            padding: "18px 20px",
            borderBottom: "1px solid #ddd",
          }}
        >
          <h1 style={{ fontSize: 28, margin: 0 }}>
            Explorar
          </h1>
        </div>

        <div>
          {assuntos.map((assunto, index) => (
            <div
              key={index}
              style={{
                padding: "18px 20px",
                borderBottom: "1px solid #eee",
              }}
            >
              <p
                style={{
                  margin: 0,
                  color: "#777",
                  fontSize: 15,
                  fontWeight: 500,
                }}
              >
                {assunto.categoria}
              </p>

              <h2
                style={{
                  margin: "4px 0 0",
                  fontSize: 20,
                  fontWeight: "bold",
                }}
              >
                {assunto.titulo}
              </h2>
            </div>
          ))}
        </div>
      </div>
    </DefaultLayoutStyled>
  );
}