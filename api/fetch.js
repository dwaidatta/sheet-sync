
// ================================================================================
// Place your CSV published Google Sheet Link HERE ->
// Looks something like -> "https://docs.google.com/spreadsheets/d/e/.../pub?output=csv"

const PUBLISHED_URL = "";

// ================================================================================

const SHEET_URL_WITH_CORS_PROXY = `https://corsproxy.io/?url=${PUBLISHED_URL}`;

// ================================================================================

// Make changes to the API as you need. Filter and load the amount of data as per needed.
// API Input -> Google Sheet Data from Published CSV
// API Output -> JSON Data (can be filtered, sorted, limited, etc.)

// ================================================================================

async function Fetch_Sheet_Data(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const csvText = await response.text();

  return csvText;
}

function parseCSV(csvText) {
  return csvText
    .trim()
    .split("\n")
    .map((row) =>
      row.split(",").map((cell) => cell.replace(/^"|"$/g, "").trim()),
    );
}

async function CSV_to_JSON(url = SHEET_URL_WITH_CORS_PROXY) {
  const csvText = await Fetch_Sheet_Data(url);

  const rows = parseCSV(csvText);

  const headers = rows[0];
  const dataRows = rows.slice(1);

  const data = dataRows.map((row) => {
    const obj = {};
    headers.forEach((header, idx) => {
      obj[header] = row[idx] || "";
    });
    return obj;
  });

  return {
    count: data.length,
    headers: headers,
    data: data,
  };
}

export { CSV_to_JSON };
