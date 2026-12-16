import { StyleSheet } from "@react-pdf/renderer";

const categoryBorder = "#d9dee7";
const categoryBackground = "#f1f4f8";
const categoryInset = 12;

export const pdfStyles = StyleSheet.create({
  page: { paddingTop: 44, paddingBottom: 48, paddingHorizontal: 44, fontFamily: "Lato", fontSize: 10, color: "#252a34" },
  header: { flexDirection: "row", alignItems: "flex-start", gap: 18, marginBottom: 24 },
  headerContent: { width: 414, flexShrink: 1 },
  logo: { width: 75, height: 75, objectFit: "contain" },
  eyebrow: { fontSize: 9, color: "#697386", marginBottom: 8 },
  title: { fontSize: 23, fontWeight: 700, marginBottom: 12 },
  description: { color: "#4b5563", lineHeight: "13pt" },
  section: { borderWidth: 1, borderColor: categoryBorder, marginBottom: 14 },
  sectionHeader: { backgroundColor: categoryBackground, paddingHorizontal: categoryInset, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: categoryBorder },
  sectionTitle: { fontSize: 14, fontWeight: 700 },
  task: { flexDirection: "row", gap: 14, paddingHorizontal: categoryInset, paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: "#edf0f4" },
  taskText: { flex: 1, minWidth: 0 },
  taskName: { fontWeight: 700, marginBottom: 3 },
  taskDescription: { color: "#697386", lineHeight: "12.5pt" },
  taskNumbers: { width: 150, flexShrink: 0, textAlign: "right" },
  taskHours: { color: "#697386", marginBottom: 3 },
  taskCost: { fontWeight: 700 },
  subtotal: { backgroundColor: categoryBackground, paddingHorizontal: categoryInset, paddingVertical: 8 },
  topSummary: { backgroundColor: categoryBackground, borderWidth: 1, borderColor: categoryBorder, padding: categoryInset, marginBottom: 16 },
  summary: { marginTop: 8, paddingTop: 14, borderTopWidth: 2, borderTopColor: "#252a34" },
  totalsLabel: { fontWeight: 700, marginBottom: 6 },
  totalsRow: { flexDirection: "row", justifyContent: "space-between", gap: 12 },
  totalsHours: { color: "#697386" },
  totalsCost: { fontWeight: 700, textAlign: "right" },
  contactFooter: { position: "absolute", bottom: 22, left: 44, right: 44, textAlign: "center", fontSize: 9, color: "#697386" },
});
