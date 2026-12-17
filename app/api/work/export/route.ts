import { workTableToUint8Array } from "@/lib/exportWorkTable";

export async function GET() {
  const data = workTableToUint8Array();

  return new Response(data, {
    headers: {
      "Content-Type":
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition":
        'attachment; filename="alison-grasso-all-work.xlsx"',
    },
  });
}
