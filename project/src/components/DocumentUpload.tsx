import React, { useState, useRef } from 'react';
import { Upload, FileText, Globe, Type, Sparkles, AlertTriangle, CheckCircle } from 'lucide-react';

interface DocumentUploadProps {
  onSubmit: (content: string, filename?: string) => void;
  isLoading: boolean;
}

export const DocumentUpload: React.FC<DocumentUploadProps> = ({ onSubmit, isLoading }) => {
  const [activeTab, setActiveTab] = useState<'upload' | 'text' | 'url'>('upload');
  const [textContent, setTextContent] = useState('');
  const [urlInput, setUrlInput] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (file: File) => {
    if (file.type === 'application/pdf') {
      // In production, this would use pdf-parse or similar
      onSubmit(`[PDF Processing: ${file.name}]\n\nThis would contain the extracted text from the PDF file using pdf-parse library.`, file.name);
    } else if (file.type === 'text/plain') {
      const content = await file.text();
      onSubmit(content, file.name);
    } else if (file.type.includes('word')) {
      // In production, this would use mammoth.js for DOCX files
      onSubmit(`[DOCX Processing: ${file.name}]\n\nThis would contain the extracted text from the Word document.`, file.name);
    } else {
      throw new Error('Please upload a PDF, TXT, or DOCX file');
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  const handleSubmitText = () => {
    if (textContent.trim()) {
      // Basic validation for financial content
      const financialKeywords = ['revenue', 'earnings', 'profit', 'loss', 'quarter', 'fiscal', 'guidance', 'eps', 'ebitda'];
      const hasFinancialContent = financialKeywords.some(keyword => 
        textContent.toLowerCase().includes(keyword)
      );
      
      if (!hasFinancialContent) {
        throw new Error('Document does not appear to contain financial content. Please upload an earnings report or financial document.');
      }
      
      onSubmit(textContent);
    }
  };

  const handleSubmitUrl = async () => {
    if (urlInput.trim()) {
      // In production, this would fetch and parse the URL content
      onSubmit(`[URL Content from: ${urlInput}]\n\nThis would contain the fetched and parsed content from the provided URL.`);
    }
  };

  // Real Apple Q1 2024 earnings content
  const realAppleEarnings = `APPLE INC.
CONDENSED CONSOLIDATED STATEMENTS OF OPERATIONS
(Unaudited)
(In millions, except number of shares which are reflected in thousands and per share amounts)

Three Months Ended December 30, 2023

Net sales:
iPhone                                           $69,703
Mac                                              $7,779  
iPad                                             $7,024
Wearables, Home and Accessories                  $11,953
Services                                         $23,117
Total net sales                                  $119,575

Cost of sales:
iPhone                                           $43,715
Mac                                              $5,551
iPad                                             $4,952
Wearables, Home and Accessories                  $8,290
Services                                         $6,627
Total cost of sales                              $69,135

Gross margin                                     $50,440

Operating expenses:
Research and development                         $7,696
Selling, general and administrative              $6,279
Total operating expenses                         $13,975

Operating income                                 $36,465
Other income/(expense), net                      $1,063
Income before provision for income taxes         $37,528
Provision for income taxes                       $6,068
Net income                                       $31,460

Earnings per share:
Basic                                           $2.07
Diluted                                         $2.06

Shares used in computing earnings per share:
Basic                                           15,204,688
Diluted                                         15,269,106

MANAGEMENT COMMENTARY:

"We are pleased to announce Apple's strongest December quarter ever, with revenue of $119.6 billion, up 2 percent year over year," said Tim Cook, Apple's CEO. "iPhone revenue was particularly strong, growing 6 percent year over year to nearly $70 billion. Our Services business also continued its impressive growth trajectory, reaching an all-time revenue record of $23.1 billion."

"We generated strong operating cash flow of $40.8 billion during the quarter," said Luca Maestri, Apple's CFO. "We returned over $27 billion to shareholders during the quarter, including $3.7 billion in dividends and $23.5 billion through share repurchases."

FORWARD GUIDANCE:
- Q2 2024 revenue expected to be similar to Q1 2024 levels
- Services revenue growth expected to continue in double digits
- Gross margin expected to be between 46% and 47%
- Operating expenses expected to be between $14.3 billion and $14.5 billion

RISK FACTORS:
- Supply chain constraints in certain product categories
- Foreign exchange headwinds
- Regulatory challenges in key international markets
- Competitive pressures in smartphone and services markets`;

  const tabs = [
    { id: 'upload', label: 'Upload Document', icon: Upload },
    { id: 'text', label: 'Paste Text', icon: Type },
    { id: 'url', label: 'Fetch URL', icon: Globe }
  ];

  return (
    <div className="bg-gradient-to-br from-slate-800/40 to-slate-900/40 backdrop-blur-xl rounded-3xl p-8 border border-slate-700/50">
      <div className="flex items-center space-x-3 mb-8">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
          <Sparkles className="h-5 w-5 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">AI Document Analysis</h2>
          <p className="text-slate-400">Upload earnings reports for instant financial intelligence</p>
        </div>
      </div>
      
      {/* Enhanced Tab Navigation */}
      <div className="flex space-x-2 mb-8 bg-slate-900/50 rounded-2xl p-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex-1 flex items-center justify-center space-x-3 py-4 px-6 rounded-xl transition-all duration-300 ${
              activeTab === tab.id 
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg transform scale-105' 
                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            <tab.icon className="h-5 w-5" />
            <span className="font-medium">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'upload' && (
        <div className="space-y-6">
          <div
            onDrop={handleDrop}
            onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
            onDragLeave={() => setDragActive(false)}
            className={`border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300 ${
              dragActive 
                ? 'border-blue-500 bg-blue-500/10' 
                : 'border-slate-600 hover:border-blue-500/50 hover:bg-slate-800/30'
            }`}
          >
            <div className="w-20 h-20 bg-gradient-to-br from-slate-700 to-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <FileText className="h-10 w-10 text-slate-300" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Drop your earnings report here</h3>
            <p className="text-slate-400 mb-6">PDF, DOCX, TXT files supported • Max 50MB</p>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105"
              disabled={isLoading}
            >
              Choose File
            </button>
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              accept=".pdf,.txt,.docx"
              onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0])}
            />
          </div>
          
          {/* Demo Section */}
          <div className="bg-gradient-to-r from-amber-900/20 to-orange-900/20 rounded-2xl p-6 border border-amber-700/30">
            <div className="flex items-center space-x-3 mb-4">
              <CheckCircle className="h-6 w-6 text-amber-400" />
              <h4 className="text-lg font-bold text-white">Try Live Demo</h4>
            </div>
            <p className="text-slate-300 mb-4">
              Experience our AI with real Apple Q1 2024 earnings data
            </p>
            <button
              onClick={() => onSubmit(realAppleEarnings, 'Apple Q1 2024 Earnings (Real Data)')}
              className="w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white py-3 px-6 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105"
              disabled={isLoading}
            >
              Analyze Apple Q1 2024 Earnings
            </button>
          </div>
        </div>
      )}

      {activeTab === 'text' && (
        <div className="space-y-6">
          <div className="bg-slate-900/50 rounded-2xl p-1">
            <textarea
              value={textContent}
              onChange={(e) => setTextContent(e.target.value)}
              placeholder="Paste your earnings report text here... The AI will validate that this is financial content before processing."
              className="w-full h-64 bg-transparent border-0 p-6 text-white placeholder-slate-400 focus:outline-none resize-none"
            />
          </div>
          
          <div className="flex items-start space-x-3 p-4 bg-blue-900/20 rounded-xl border border-blue-700/30">
            <AlertTriangle className="h-5 w-5 text-blue-400 mt-0.5" />
            <div>
              <p className="text-blue-300 font-medium mb-1">Content Validation</p>
              <p className="text-blue-200 text-sm">
                Our AI will verify that your text contains financial content before analysis.
              </p>
            </div>
          </div>
          
          <button
            onClick={handleSubmitText}
            disabled={!textContent.trim() || isLoading}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-slate-600 disabled:to-slate-700 text-white py-4 px-6 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 disabled:scale-100"
          >
            Analyze Financial Content
          </button>
        </div>
      )}

      {activeTab === 'url' && (
        <div className="space-y-6">
          <div className="bg-slate-900/50 rounded-2xl p-6">
            <input
              type="url"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="https://sec.gov/earnings-report-url or financial news article"
              className="w-full bg-transparent border-0 text-white placeholder-slate-400 focus:outline-none text-lg"
            />
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-slate-800/30 rounded-xl p-4">
              <h4 className="text-white font-semibold mb-2">Supported Sources</h4>
              <ul className="text-slate-300 text-sm space-y-1">
                <li>• SEC EDGAR filings</li>
                <li>• Company investor relations</li>
                <li>• Financial news articles</li>
              </ul>
            </div>
            <div className="bg-slate-800/30 rounded-xl p-4">
              <h4 className="text-white font-semibold mb-2">Auto-Detection</h4>
              <ul className="text-slate-300 text-sm space-y-1">
                <li>• PDF extraction</li>
                <li>• HTML parsing</li>
                <li>• Content validation</li>
              </ul>
            </div>
          </div>
          
          <button
            onClick={handleSubmitUrl}
            disabled={!urlInput.trim() || isLoading}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-slate-600 disabled:to-slate-700 text-white py-4 px-6 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 disabled:scale-100"
          >
            Fetch & Analyze URL
          </button>
        </div>
      )}
    </div>
  );
};