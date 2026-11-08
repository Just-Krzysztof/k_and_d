import { Text } from "@react-pdf/renderer";
import { pdfStyles } from "./estimate-pdf-styles";

export function EstimatePdfContact({ phone, email }: { phone: string; email: string }) {
  return (
    <Text
      fixed
      style={pdfStyles.contactFooter}
      render={({ pageNumber, totalPages }) => pageNumber === totalPages ? `${phone}  •  ${email}` : ""}
    />
  );
}
