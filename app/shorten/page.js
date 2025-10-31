"use client";
import Link from "next/link";
import React, { useState } from "react";

const Shorten = () => {
  const [url, seturl] = useState("");
  const [shorturl, setshorturl] = useState("");
  const [generated, setGenerated] = useState("");
  const [loading, setLoading] = useState(false);

  const generate = () => {
    if (!url || !shorturl) {
      alert("Please fill in both fields!");
      return;
    }

    setLoading(true);

    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({
      url: url,
      shorturl: shorturl,
    });

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow",
    };

    fetch("/api/generate", requestOptions)
      .then((response) => response.json())
      .then((result) => {
        alert(result.message);
        console.log(result);
        seturl("");
        setshorturl("");
        setGenerated(`${process.env.NEXT_PUBLIC_HOST}/${shorturl}`);
      })
      .catch((error) => console.error(error))
      .finally(() => setLoading(false));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 px-4">
      <div className="max-w-lg w-full bg-white shadow-2xl border border-gray-100 p-10 rounded-2xl flex flex-col gap-6 transition-all duration-300">
        <h1 className="font-bold text-3xl text-center text-blue-700">
          BitLinks Shortener
        </h1>
        <p className="text-gray-500 text-center text-sm">
          Shorten long, messy URLs into clean, shareable links in seconds.
        </p>

        <div className="flex flex-col gap-4 mt-4">
          <input
            className="p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm transition-all duration-200"
            value={url}
            type="text"
            placeholder="Enter your URL"
            onChange={(e) => seturl(e.target.value)}
          />

          <input
            className="p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent shadow-sm transition-all duration-200"
            value={shorturl}
            type="text"
            placeholder="Enter your preferred short URL"
            onChange={(e) => setshorturl(e.target.value)}
          />

          <button
            onClick={generate}
            disabled={loading}
            className={`bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white font-semibold py-2 px-6 rounded-lg shadow-lg mt-2 transition-all duration-300 ${
              loading ? "opacity-60 cursor-not-allowed" : "hover:scale-[1.02]"
            }`}
          >
            {loading ? "Generating..." : "Generate"}
          </button>
        </div>

        {generated && (
          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4 text-center transition-all duration-300">
            <p className="font-semibold text-gray-700 mb-2">
              Your new short URL:
            </p>
            <Link
              target="_blank"
              href={generated}
              className="text-blue-600 font-mono hover:underline break-all"
            >
              {generated}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Shorten;
