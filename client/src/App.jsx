import React, { useState } from "react";

const App = () => {
  const [typeData, setTypeData] = useState("");
  const [selectFile, setSelectFile] = useState(null);
  const [resultText, setResult] = useState({ summary: "", error: "" });

  const sendData = async () => {
    try {
      // Case 1: Text only
      if (selectFile === null && typeData.trim() !== "") {
        const res = await fetch("http://localhost:5000/text", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ text: typeData }),
        });

        const result = await res.json();
        setResult(result);
        return;
      }

      // Case 2: File only
      if (selectFile !== null) {
        const formdata = new FormData();
        formdata.append("doc", selectFile);

        const res = await fetch("http://localhost:5000/fileText", {
          method: "POST",
          body: formdata,
        });

        const result = await res.json();
        setResult(result);
        return;
      }

      alert("Please upload a file or enter text");
    } catch (err) {
      setResult({ summary: "", error: "Something went wrong" });
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-purple-300 via-blue-300 to-pink-300 flex flex-col items-center px-4 py-10">
      <h1 className="text-5xl font-extrabold bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 bg-clip-text text-transparent mb-3">
        New Summary
      </h1>

      <p className="text-gray-800 text-lg mb-10 text-center max-w-xl font-medium">
        Upload a file or paste text below to generate a smart AI summary.
      </p>

      <div className="w-full max-w-3xl bg-white/40 backdrop-blur-xl rounded-3xl p-10 shadow-2xl border border-white/60">
        {/* Textarea */}
        <textarea
          className="w-full min-h-[22vh] bg-white/70 rounded-2xl p-5 text-gray-900 text-lg 
          focus:outline-none focus:ring-4 focus:ring-pink-300 resize-none placeholder-gray-500 shadow-inner"
          placeholder="Message the summarizer…"
          onChange={(e) => {
            setTypeData(e.target.value);
            setSelectFile(null); // remove file if typing
          }}
          value={typeData}
        />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mt-8">
          {/* Upload Button */}
          <label
            htmlFor="fileInput"
            className="cursor-pointer bg-gradient-to-r from-purple-500 to-blue-500 
            hover:opacity-90 text-white px-6 py-3 rounded-xl font-semibold shadow-md transition-all"
          >
            Upload File
          </label>

          <input
            type="file"
            id="fileInput"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files[0];
              if (file) {
                console.log("Selected file:", file);
                setSelectFile(file);
                setTypeData(""); // clear typed text
              }
            }}
          />

          {/* Summarize Button */}
          <button
            type="button"
            onClick={sendData}
            className="w-full md:w-auto bg-gradient-to-r from-orange-500 to-pink-500 
            hover:opacity-90 text-white px-7 py-3 rounded-xl font-bold shadow-lg transition-all"
          >
            Summarize
          </button>
        </div>

        {/* File Preview */}
        {selectFile && (
          <p className="mt-3 text-gray-700">
            Selected file: <strong>{selectFile.name}</strong>
          </p>
        )}
      </div>

      {/* Result */}
      {resultText.summary && (
        <div className="mt-5 p-5 bg-white rounded-xl shadow">
          {resultText.summary}
        </div>
      )}
      {resultText.error && (
        <div className="mt-5 p-5 bg-red-200 rounded-xl shadow text-red-900">
          {resultText.error}
        </div>
      )}
    </div>
  );
};

export default App;
