import { useState } from 'react';
import { AlertTriangle, CheckCircle, Shield, TrendingUp } from 'lucide-react';

interface AnalysisResult {
  classification: 'safe' | 'harmful';
  confidence: number;
  category?: string;
  severity?: 'low' | 'medium' | 'high';
  flags?: string[];
}

export default function App() {
  const [text, setText] = useState('');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const analyzeText = async () => {
  if (!text.trim()) return;

  setIsAnalyzing(true);

  try {
    const response = await fetch("https://https://cyberbulling-detection.onrender.com/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text }),
    });

    const data = await response.json();

    const finalClassification =
  data.classification === "harmful" && data.confidence < 0.75
    ? "safe"
    : data.classification;

setResult({
  classification: finalClassification,
  confidence: data.confidence,
  severity:
    finalClassification === "harmful"
      ? data.confidence > 0.9
        ? "high"
        : data.confidence > 0.75
        ? "medium"
        : "low"
      : undefined,
});

  } catch (error) {
    console.error(error);

    alert("Failed to connect to backend");
  }

  setIsAnalyzing(false);
};
const reset = () => {
  setText('');
  setResult(null);
};


  return (
    <div className="min-h-screen bg-black p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Shield className="w-12 h-12 text-yellow-400" />
            <h1 className="text-4xl font-bold text-yellow-400">Cyberbullying Detection</h1>
          </div>
          <p className="text-lg text-gray-300">
            AI-powered system to identify and classify harmful language in online text
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-gray-900 rounded-2xl shadow-xl border-2 border-yellow-400 p-8">
          {/* Input Section */}
          <div className="mb-6">
            <label htmlFor="text-input" className="block text-sm font-semibold text-yellow-400 mb-2">
              Enter text to analyze
            </label>
            <textarea
              id="text-input"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type or paste the text you want to analyze for potential cyberbullying content..."
              className="w-full h-40 px-4 py-3 bg-black border-2 border-gray-700 text-white rounded-lg focus:outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/20 transition-all resize-none placeholder:text-gray-500"
            />
            <div className="flex items-center justify-between mt-2">
              <span className="text-sm text-gray-400">{text.length} characters</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 mb-8">
            <button
              onClick={analyzeText}
              disabled={!text.trim() || isAnalyzing}
              className="flex-1 bg-yellow-400 text-black font-semibold py-3 px-6 rounded-lg hover:bg-yellow-300 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed transition-all transform hover:scale-[1.02] active:scale-[0.98]"
            >
              {isAnalyzing ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-3 border-black border-t-transparent rounded-full animate-spin" />
                  Analyzing...
                </span>
              ) : (
                'Analyze Text'
              )}
            </button>
            <button
              onClick={reset}
              className="px-6 py-3 border-2 border-gray-700 text-gray-300 font-semibold rounded-lg hover:bg-gray-800 transition-all"
            >
              Clear
            </button>
          </div>

          {/* Results Section */}
          {result && (
            <div className="border-t-2 border-gray-700 pt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-xl font-bold text-yellow-400 mb-4">Analysis Results</h2>

              {/* Classification Badge */}
              <div className="mb-6">
                {result.classification === 'safe' ? (
                  <div className="flex items-center gap-3 p-4 bg-green-500/20 border-2 border-green-500 rounded-lg">
                    <CheckCircle className="w-8 h-8 text-green-400 flex-shrink-0" />
                    <div>
                      <h3 className="font-bold text-green-400 text-lg">Safe Content</h3>
                      <p className="text-green-300">No harmful language detected</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-3 p-4 rounded-lg border-2 bg-red-500/20 border-red-500">
                    <AlertTriangle className="w-8 h-8 flex-shrink-0 text-red-400" />
                    <div>
                      <h3 className="font-bold text-lg text-red-400">
                        Harmful Content Detected
                      </h3>
                      <p className="text-red-300">
                        Severity: <span className="font-semibold capitalize">{result.severity}</span>
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-black border border-gray-700 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="w-5 h-5 text-yellow-400" />
                    <h4 className="font-semibold text-gray-200">Confidence Score</h4>
                  </div>
                  <div className="flex items-end gap-2">
                    <span className="text-3xl font-bold text-yellow-400">
                      {(result.confidence * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div className="mt-2 w-full bg-gray-800 rounded-full h-2">
                    <div
                      className="bg-yellow-400 h-2 rounded-full transition-all duration-700"
                      style={{ width: `${result.confidence * 100}%` }}
                    />
                  </div>
                </div>

                {result.category && (
                  <div className="bg-black border border-gray-700 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-200 mb-2">Primary Category</h4>
                    <span className="inline-block px-3 py-1 bg-red-500/20 border border-red-500 text-red-400 rounded-full font-medium capitalize">
                      {result.category}
                    </span>
                  </div>
                )}
              </div>

              {/* Flags */}
              {result.flags && result.flags.length > 0 && (
                <div className="bg-black border border-gray-700 p-4 rounded-lg mb-6">
                  <h4 className="font-semibold text-gray-200 mb-3">Detected Issues</h4>
                  <div className="flex flex-wrap gap-2">
                    {result.flags.map((flag, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-red-500/20 border border-red-500 text-red-400 rounded-full text-sm font-medium capitalize"
                      >
                        {flag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Recommendations */}
              <div className="bg-yellow-400/10 border-l-4 border-yellow-400 p-4 rounded">
                <h4 className="font-semibold text-yellow-400 mb-2">Recommendations</h4>
                <ul className="text-gray-300 text-sm space-y-1">
                  {result.classification === 'harmful' ? (
                    <>
                      <li>• Content should be reviewed by a moderator</li>
                      <li>• Consider flagging for further investigation</li>
                      <li>• User may need warning or temporary restriction</li>
                    </>
                  ) : (
                    <>
                      <li>• Content appears safe for publication</li>
                      <li>• No immediate action required</li>
                      <li>• Continue monitoring user activity</li>
                    </>
                  )}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Example Texts */}
        <div className="mt-8 bg-gray-900 border-2 border-gray-700 rounded-xl shadow-md p-6">
          <h3 className="font-semibold text-yellow-400 mb-3">Try Example Texts</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <button
              onClick={() => setText("Great job on the project! Really impressed with your work.")}
              className="text-left p-3 bg-green-500/10 border border-green-500 rounded-lg hover:bg-green-500/20 transition-colors"
            >
              <span className="text-xs font-semibold text-green-400 uppercase">Safe Example</span>
              <p className="text-sm text-gray-300 mt-1">"Great job on the project! Really impressed..."</p>
            </button>
            <button
              onClick={() => setText("You're such an idiot. Nobody likes you and you should just quit.")}
              className="text-left p-3 bg-red-500/10 border border-red-500 rounded-lg hover:bg-red-500/20 transition-colors"
            >
              <span className="text-xs font-semibold text-red-400 uppercase">Harmful Example</span>
              <p className="text-sm text-gray-300 mt-1">"You're such an idiot. Nobody likes you..."</p>
            </button>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-8 text-center text-sm text-gray-400">
          <p>Made by Priyansu Panda</p>
          
        </div>
      </div>
    </div>
  );
}