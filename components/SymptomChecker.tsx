import React, { useState, useRef } from 'react';
import { Mic, Send, StopCircle, Loader2 } from 'lucide-react';
import { analyzeSymptomText } from '../services/geminiService';
import AnalysisView from './AnalysisView';
import { AnalysisResult } from '../types';

const SymptomChecker: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  
  // Audio recording refs
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const handleAnalyze = async (text: string, audioBlob?: Blob) => {
    if (!text && !audioBlob) return;
    
    setIsAnalyzing(true);
    try {
      let audioBase64: string | undefined;
      
      if (audioBlob) {
        audioBase64 = await new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => {
            const base64 = (reader.result as string).split(',')[1];
            resolve(base64);
          };
          reader.readAsDataURL(audioBlob);
        });
      }

      const analysis = await analyzeSymptomText(text, audioBase64);
      setResult(analysis);
    } catch (error) {
      alert("Failed to analyze symptoms. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        handleAnalyze(inputText, audioBlob); // Analyze immediately after stop
        // Stop all tracks
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) {
      console.error("Error accessing microphone:", err);
      alert("Could not access microphone. Please check permissions.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  if (result) {
    return <AnalysisView result={result} onReset={() => { setResult(null); setInputText(''); }} />;
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">How are you feeling?</h2>
        <p className="text-slate-500">Describe your symptoms in detail. You can type or speak.</p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <textarea
          className="w-full h-40 p-4 rounded-xl border border-slate-200 resize-none focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all text-slate-700 placeholder:text-slate-400"
          placeholder="E.g., I've had a throbbing headache for 3 days and sensitivity to light..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          disabled={isAnalyzing || isRecording}
        />

        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-2">
            {!isRecording ? (
              <button
                onClick={startRecording}
                disabled={isAnalyzing}
                className="p-3 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors disabled:opacity-50"
                title="Start Voice Input"
              >
                <Mic className="w-5 h-5" />
              </button>
            ) : (
              <button
                onClick={stopRecording}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-red-50 text-red-600 animate-pulse border border-red-200"
              >
                <StopCircle className="w-5 h-5" />
                <span className="text-sm font-medium">Recording... Tap to stop</span>
              </button>
            )}
          </div>

          <button
            onClick={() => handleAnalyze(inputText)}
            disabled={(!inputText.trim() && !isRecording) || isAnalyzing}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-teal-600 text-white font-medium hover:bg-teal-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                Analyze Symptoms
                <Send className="w-5 h-5" />
              </>
            )}
          </button>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-3 gap-4 text-center">
        <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm">
          <div className="text-2xl font-bold text-teal-600 mb-1">24/7</div>
          <div className="text-xs text-slate-500">Availability</div>
        </div>
        <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm">
          <div className="text-2xl font-bold text-teal-600 mb-1">AI</div>
          <div className="text-xs text-slate-500">Powered Analysis</div>
        </div>
        <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm">
          <div className="text-2xl font-bold text-teal-600 mb-1">100%</div>
          <div className="text-xs text-slate-500">Private</div>
        </div>
      </div>
    </div>
  );
};

export default SymptomChecker;