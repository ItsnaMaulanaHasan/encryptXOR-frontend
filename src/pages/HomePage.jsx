import { AlertCircle, Check, Copy, Lock, RefreshCcw } from "lucide-react";
import { useState } from "react";

function HomePage() {
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [copied, setCopied] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState(null);
  const [key, setKey] = useState("");

  const handleCopy = () => {
    navigator.clipboard.writeText(outputText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setInputText("");
    setOutputText("");
    setCopied(false);
    setError("");
    setKey("");
  };

  const handleProcess = async () => {
    setError("");
    if (!inputText.trim()) {
      setError("Pleace enter text to encrypt");
      return;
    }

    if (!key.trim()) {
      setError("Please enter encryption key");
      return;
    }

    setIsProcessing(true);

    try {
      const endpoint = import.meta.env.VITE_BASE_URL + "/encrypt";

      const formData = new URLSearchParams();
      formData.append("plainText", inputText);
      formData.append("key", key);

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formData.toString(),
      });

      const data = await response.json();

      if (data.success) {
        setOutputText(data.result);
        setError("");
      } else {
        setError(data.message || "Operation failed");
        setOutputText("");
      }
    } catch (err) {
      setError("Internal server error: " + err);
      setOutputText("");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <main className="min-h-screen bg-linear-to-br from-slate-900 via-purple-900 to-slate-900 p-9">
      {/* header */}
      <div className="flex flex-col gap-3 items-center">
        <h1 className="text-4xl text-white font-bold">Encrypt Tool</h1>
        <p className="text-purple-300">Secure yout messages with encryption</p>
      </div>

      {/* content */}
      <div className="flex flex-col gap-10 mt-10">
        {/* input plain text */}
        <div className="bg-slate-800/50 backdrop-blur border border-slate-700 p-6 rounded-2xl flex flex-col gap-5">
          <label className="text-white font-semibold">Input Text</label>
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="w-full h-48 bg-slate-900/50 rounded-2xl border border-slate-600 p-3 text-white focus:outline-none resize-none"
            placeholder={`Enter text to encrypt`}
          />
        </div>

        {/* result decrypt text */}
        <div className="bg-slate-800/50 backdrop-blur border border-slate-700 p-6 rounded-2xl flex flex-col gap-5">
          <div className="flex justify-between items-center">
            <label className="text-white font-semibold">Output Text</label>
            {outputText && (
              <button
                onClick={handleCopy}
                className="flex items-center gap-3 text-sm text-purple-400 hover:text-purple-300">
                {copied ? (
                  <>
                    <Check /> Copied!
                  </>
                ) : (
                  <>
                    <Copy /> Copy
                  </>
                )}
              </button>
            )}
          </div>
          <div className="w-full h-48 bg-slate-900/50 rounded-2xl border border-slate-600 p-3 text-white">
            {outputText || (
              <span className="text-gray-500">
                Encrypted text will appear here...
              </span>
            )}
          </div>
        </div>

        {/* input key */}
        <div className="bg-slate-800/50 backdrop-blur border border-slate-700 p-6 rounded-2xl flex flex-col gap-5">
          <label className="text-white font-semibold">Key</label>
          <input
            type="text"
            value={key}
            onChange={(e) => setKey(e.target.value)}
            className="w-full h-15 bg-slate-900/50 rounded-2xl border border-slate-600 p-3 text-white focus:outline-none"
            placeholder="Enter your secret key"
          />
        </div>

        {/* error */}
        {error && (
          <div className="flex items-center text-red-500 border border-red-500/50 bg-red-500/10 rounded-2xl p-4 gap-3">
            <AlertCircle />
            {error}
          </div>
        )}

        {/* action buttons */}
        <div className="flex justify-center gap-10">
          <button
            onClick={handleProcess}
            disabled={isProcessing}
            className={`flex gap-3 text-white bg-gray-400 p-5 rounded-2xl min-w-40 text-xl items-center justify-center font-semibold cursor-pointer transition-all duration-300 bg-linear-to-r from-purple-500 to-pink-500 hover:shadow-lg hover:shadow-purple-500/50"${
              isProcessing ? "opacity-50 cursor-not-allowed" : "hover:scale-105"
            }`}>
            {isProcessing ? (
              <>
                <RefreshCcw className="animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Lock /> Encrypt Text
              </>
            )}
          </button>
          <button
            onClick={handleReset}
            className="flex gap-3 text-white bg-gray-400 p-5 rounded-2xl min-w-40 text-xl items-center justify-center font-semibold cursor-pointer">
            <RefreshCcw />
            Reset
          </button>
        </div>
      </div>
    </main>
  );
}

export default HomePage;
