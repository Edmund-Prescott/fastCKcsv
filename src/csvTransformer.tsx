import React, { useState } from "react";
import Papa from "papaparse";

type OriginalRow = {
  Name: string;
  "Set code": string;
  Foil: string;
  Quantity: string;
};

type EditedRow = {
  Title: string;
  Edition: string;
  Foil: string;
  Qty: string;
};

const CsvTransformer: React.FC = () => {
  const [editedData, setEditedData] = useState<EditedRow[] | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    Papa.parse<OriginalRow>(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const transformed: EditedRow[] = results.data.map((row) => {
          let title = row.Name;
          let edition = row["Set code"];

          // If the set code is longer than 3 and starts with T, append Token
          if (edition.length > 3 && edition.startsWith("T")) {
            title += " Token";
            edition = edition.slice(1);
          } else if (edition.startsWith("P")) {
            edition = "Promotional";
          }

          return {
            Title: title,
            Edition: edition,
            Foil: row.Foil,
            Qty: row.Quantity,
          };
        });

        setEditedData(transformed);
      },
    });
  };

  const downloadCsv = () => {
    if (!editedData) return;

    const csv = Papa.unparse(editedData, {
      header: true,
      newline: "\r\n",
      quotes: (_value, column) => column === 0, // quote Title column
    });

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "edited.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const reset = () => {
  setEditedData(null);

  const input = document.querySelector(
    'input[type="file"]'
  ) as HTMLInputElement | null;

  if (input) input.value = "";
};

  return (
    <div>
      <input
        type="file"
        accept=".csv"
        onChange={handleFileUpload}
      />

      {editedData && (
        <button type="button" onClick={downloadCsv}>
          Download CSV
        </button>
      )}

      <button type="button" onClick={reset}>Reset</button>
    </div>
  );
};

export default CsvTransformer;
