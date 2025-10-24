import React, { useState } from 'react';

interface ScriptDisplayProps {
  script: string;
  isLoading: boolean;
  error: string;
}

const CopyIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
  </svg>
);

const CheckIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const DownloadIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" x2="12" y1="15" y2="3" />
  </svg>
);


export const ScriptDisplay: React.FC<ScriptDisplayProps> = ({ script, isLoading, error }) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = () => {
    if (!script) return;
    navigator.clipboard.writeText(script).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }).catch(err => {
      console.error('Failed to copy text: ', err);
    });
  };

  const handleDownload = () => {
    if (!script) return;
    const blob = new Blob([script], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'noi-dung-phat-phap.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white rounded-lg border border-slate-200 shadow-sm flex flex-col">
      <div className="p-6 border-b border-slate-200 flex justify-between items-center">
        <h2 className="text-lg font-semibold text-emerald-800">3. Nội Dung Giọng Đọc</h2>
        {script && !isLoading && (
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 text-sm text-slate-600 hover:text-emerald-700 disabled:text-emerald-500 transition-colors p-2 rounded-md hover:bg-slate-100"
              title={isCopied ? "Đã sao chép!" : "Sao chép"}
              disabled={isCopied}
            >
              {isCopied ? <CheckIcon className="text-emerald-600" /> : <CopyIcon />}
              {isCopied ? "Đã sao chép" : ""}
            </button>
            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 text-sm text-slate-600 hover:text-emerald-700 transition-colors p-2 rounded-md hover:bg-slate-100"
              title="Tải về file .txt"
            >
              <DownloadIcon />
            </button>
          </div>
        )}
      </div>
      <div className="p-6">
        {error && <p className="text-red-600 bg-red-100 p-4 rounded-md">{error}</p>}

        {!error && isLoading && !script && (
          <div className="flex flex-col items-center justify-center h-full text-slate-500 min-h-[200px]">
            <svg className="w-12 h-12 mb-4 animate-pulse text-emerald-300" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 21a9 9 0 0 0 9-9 9 9 0 0 0-9-9 9 9 0 0 0-9 9 9 9 0 0 0 9 9z"/>
              <path d="m8 11 4 4 4-4"/>
              <path d="M12 3v1"/>
            </svg>
            <p className="text-center">Đang chờ tín hiệu từ vũ trụ... <br/> Nội dung sẽ sớm được hiển thị.</p>
          </div>
        )}
        
        {script && (
          <div className="prose prose-slate max-w-none text-lg leading-relaxed whitespace-pre-wrap">
            {script}
          </div>
        )}

        {!isLoading && !script && !error && (
          <div className="flex flex-col items-center justify-center h-full text-slate-400 min-h-[200px]">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="mb-4">
              <path d="M12 3v6"/>
              <path d="M12 15v6"/>
              <path d="M18.36 5.64 16.24 7.76"/>
              <path d="M5.64 5.64 7.76 7.76"/>
              <path d="M21 12h-6"/>
              <path d="M9 12H3"/>
              <path d="M18.36 18.36 16.24 16.24"/>
              <path d="M5.64 18.36 7.76 16.24"/>
            </svg>
            <p className="text-center">Nội dung kịch bản sẽ xuất hiện ở đây.</p>
          </div>
        )}
      </div>
    </div>
  );
}
