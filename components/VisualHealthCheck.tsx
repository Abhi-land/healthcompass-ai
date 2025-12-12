import React, { useState } from 'react';
import { Camera, Upload, X, Loader2 } from 'lucide-react';
import { analyzeVisualSymptom } from '../services/geminiService';
import AnalysisView from './AnalysisView';
import { AnalysisResult } from '../types';

const VisualHealthCheck: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [description, setDescription] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedImage) return;

    setIsAnalyzing(true);
    try {
      // Remove data URL prefix for API
      const base64Data = selectedImage.split(',')[1];
      const analysis = await analyzeVisualSymptom(base64Data, description);
      setResult(analysis);
    } catch (error) {
      alert("Failed to analyze image. Please ensure it is a clear photo.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  if (result) {
    return <AnalysisView result={result} onReset={() => { setResult(null); setSelectedImage(null); setDescription(''); }} />;
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Visual Health Check</h2>
        <p className="text-slate-500">Upload a photo of a skin issue, swelling, or minor injury for AI assessment.</p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        {!selectedImage ? (
          <div className="border-2 border-dashed border-slate-300 rounded-xl p-12 flex flex-col items-center justify-center text-slate-400 hover:bg-slate-50 hover:border-teal-500 transition-all group">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-teal-50">
              <Camera className="w-8 h-8 text-slate-400 group-hover:text-teal-600 transition-colors" />
            </div>
            <p className="font-medium text-slate-600">Click to upload or drag photo</p>
            <p className="text-sm mt-1">Supports JPG, PNG</p>
            <input 
              type="file" 
              accept="image/*" 
              onChange={handleImageUpload} 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          </div>
        ) : (
          <div className="relative rounded-xl overflow-hidden border border-slate-200 bg-slate-900">
            <img src={selectedImage} alt="Preview" className="w-full h-64 object-contain" />
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute top-2 right-2 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}

        <div className="mt-6">
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Add context (optional)
          </label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="E.g., Itchy, appeared yesterday, painful to touch..."
            className="w-full p-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>

        <button
          onClick={handleAnalyze}
          disabled={!selectedImage || isAnalyzing}
          className="w-full mt-6 flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-teal-600 text-white font-medium hover:bg-teal-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Analyzing Image...
            </>
          ) : (
            <>
              Analyze Photo
              <Upload className="w-5 h-5" />
            </>
          )}
        </button>
      </div>

      <div className="mt-6 p-4 bg-amber-50 rounded-lg border border-amber-100 flex gap-3 text-sm text-amber-800">
         <div className="min-w-[24px]">
           <Camera className="w-6 h-6" />
         </div>
         <p>
           <strong>Privacy Note:</strong> Images are processed securely and not stored permanently. 
           Avoid uploading photos of sensitive areas or identifying faces if not relevant.
         </p>
      </div>
    </div>
  );
};

export default VisualHealthCheck;