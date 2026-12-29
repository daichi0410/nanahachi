export default function RequiredBadge() {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: 59,
        height: 30,
        backgroundColor: "var(--color-accent-red)",
        color: "#fff",
        fontSize: 18,
        fontWeight: 700,
        borderRadius: 2,
        flexShrink: 0,
      }}
    >
      必須
    </span>
  );
}
