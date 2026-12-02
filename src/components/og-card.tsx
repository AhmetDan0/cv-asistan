export function OgCard() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#17130e",
        color: "#f2ece1",
        padding: "64px 72px",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: 22,
          letterSpacing: 4,
          textTransform: "uppercase",
          color: "#a49a88",
        }}
      >
        <span>Portfolyo · 2026</span>
        <span style={{ display: "flex", alignItems: "center", gap: 12, color: "#e4694a" }}>
          <span style={{ width: 44, height: 2, background: "#e4694a" }} />
          Boğaziçi Üniversitesi
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 132,
            lineHeight: 1,
            letterSpacing: -4,
          }}
        >
          <span>Ahmet</span>
          <span>
            Danişmant<span style={{ color: "#e4694a" }}>.</span>
          </span>
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 28,
            color: "#a49a88",
          }}
        >
          Yönetim Bilişim Sistemleri Öğrencisi · React · TypeScript
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          borderTop: "2px solid #322d26",
          paddingTop: 24,
          fontSize: 22,
          color: "#a49a88",
        }}
      >
        <span>CV verisiyle yanıtlayan asistan</span>
        <span style={{ color: "#e4694a" }}>github.com/AhmetDan0</span>
      </div>
    </div>
  );
}
