import { google, sheets_v4 } from "googleapis";

export async function getGoogleSheetsClient() {
  const credentials = JSON.parse(
    Buffer.from(
      process.env.GOOGLE_SHEETS_CREDENTIALS as string,
      "base64"
    ).toString("ascii")
  );

  const auth = new google.auth.GoogleAuth({
    credentials,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  const sheets = google.sheets({ version: "v4", auth });

  return sheets;
}

export async function appendToSheet(
  sheets: sheets_v4.Sheets,
  data: string[][]
): Promise<sheets_v4.Schema$AppendValuesResponse> {
  try {
    const response = await sheets.spreadsheets.values.append({
      spreadsheetId: process.env.GOOGLE_SHEET_ID,
      range: "Sheet1!A1",
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values: data,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error appending data to Google Sheet:", error);
    throw new Error("Failed to append data to Google Sheet.");
  }
}
