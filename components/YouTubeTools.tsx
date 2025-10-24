import React, { useState } from 'react';

// Reusable icons
const SpinnerIcon: React.FC = () => (
  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>
);

const PhotoIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline>
    </svg>
);

const DescriptionIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><line x1="10" y1="9" x2="8" y2="9"></line>
    </svg>
);

const TagsIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12.586 2.586a2 2 0 0 0-2.828 0L2.172 10.172a2 2 0 0 0 0 2.828l7.414 7.414a2 2 0 0 0 2.828 0l7.586-7.586a2 2 0 0 0 0-2.828Z"></path><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"></circle>
    </svg>
);

const CopyIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" /><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
  </svg>
);

const CheckIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

interface CopyButtonProps {
    textToCopy: string;
}

const CopyButton: React.FC<CopyButtonProps> = ({ textToCopy }) => {
    const [isCopied, setIsCopied] = useState(false);
    const handleCopy = () => {
        if (!textToCopy) return;
        navigator.clipboard.writeText(textToCopy).then(() => {
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2000);
        });
    };
    return (
        <button
            onClick={handleCopy}
            className="absolute top-3 right-3 flex items-center gap-1.5 text-xs text-slate-500 hover:text-emerald-700 bg-slate-100 hover:bg-slate-200 transition-colors p-2 rounded-md"
            title={isCopied ? "Đã sao chép!" : "Sao chép"}
            disabled={isCopied}
        >
            {isCopied ? <CheckIcon className="text-emerald-600" /> : <CopyIcon />}
        </button>
    );
};


interface YouTubeToolsProps {
  onGenerateThumbnail: () => void;
  onGenerateDescription: () => void;
  onGenerateTags: () => void;
  thumbnail: string;
  description: string;
  tags: string;
  isGeneratingThumbnail: boolean;
  isGeneratingDescription: boolean;
  isGeneratingTags: boolean;
  error: string;
}

export const YouTubeTools: React.FC<YouTubeToolsProps> = ({
  onGenerateThumbnail,
  onGenerateDescription,
  onGenerateTags,
  thumbnail,
  description,
  tags,
  isGeneratingThumbnail,
  isGeneratingDescription,
  isGeneratingTags,
  error,
}) => {
  return (
    <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-6 flex flex-col gap-8">
      <div>
        <h2 className="text-lg font-semibold text-emerald-800">4. Công Cụ Hỗ Trợ YouTube</h2>
        <p className="text-sm text-slate-600 mt-1">
          Hoàn thiện video của bạn với các công cụ tạo thumbnail, mô tả và tags chuẩn SEO.
        </p>
         {error && <p className="mt-4 text-sm text-red-600 bg-red-100 p-3 rounded-md">{error}</p>}
      </div>
      
      {/* Thumbnail Generator */}
      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-1">
            <h3 className="font-semibold text-slate-700">Tạo Thumbnail</h3>
            <p className="text-sm text-slate-500 mt-1">Tạo ảnh bìa 16:9 không chứa chữ, mang phong cách tĩnh tại, thiền định.</p>
            <button
                onClick={onGenerateThumbnail}
                disabled={isGeneratingThumbnail}
                className="mt-4 w-full md:w-auto flex items-center justify-center bg-emerald-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition duration-150 ease-in-out disabled:bg-slate-400 disabled:cursor-not-allowed"
            >
                {isGeneratingThumbnail ? (
                    <><SpinnerIcon /> Đang vẽ...</>
                ) : (
                    <><PhotoIcon /> <span className="ml-2">Tạo Ảnh Bìa</span></>
                )}
            </button>
        </div>
        <div className="flex-1 h-48 bg-slate-100 rounded-lg flex items-center justify-center overflow-hidden border">
            {isGeneratingThumbnail ? (
                <div className="text-slate-400 text-sm">Đang tải ảnh...</div>
            ) : thumbnail ? (
                <img src={thumbnail} alt="Generated Thumbnail" className="w-full h-full object-cover"/>
            ) : (
                <div className="text-slate-400 text-sm p-4 text-center">Ảnh thumbnail sẽ hiển thị ở đây</div>
            )}
        </div>
      </div>

      {/* Description Generator */}
      <div className="border-t border-slate-200 pt-6">
          <h3 className="font-semibold text-slate-700">Tạo Mô Tả Video</h3>
          <p className="text-sm text-slate-500 mt-1">Tạo mô tả video chuẩn SEO, thu hút người xem và chứa các hashtag liên quan.</p>
          <button
                onClick={onGenerateDescription}
                disabled={isGeneratingDescription}
                className="mt-4 w-full md:w-auto flex items-center justify-center bg-emerald-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition duration-150 ease-in-out disabled:bg-slate-400 disabled:cursor-not-allowed"
          >
              {isGeneratingDescription ? (
                  <><SpinnerIcon /> Đang viết...</>
              ) : (
                  <><DescriptionIcon /> <span className="ml-2">Tạo Mô Tả</span></>
              )}
          </button>
          {(isGeneratingDescription || description) && (
              <div className="mt-4 p-4 bg-slate-50 border rounded-md relative whitespace-pre-wrap text-slate-700 text-sm">
                  {isGeneratingDescription && !description && "Đang tạo mô tả..."}
                  {description}
                  {description && <CopyButton textToCopy={description} />}
              </div>
          )}
      </div>
      
      {/* Tags Generator */}
      <div className="border-t border-slate-200 pt-6">
          <h3 className="font-semibold text-slate-700">Tạo Thẻ Tags</h3>
          <p className="text-sm text-slate-500 mt-1">Gợi ý danh sách các từ khóa liên quan để tăng khả năng tìm kiếm cho video.</p>
          <button
                onClick={onGenerateTags}
                disabled={isGeneratingTags}
                className="mt-4 w-full md:w-auto flex items-center justify-center bg-emerald-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition duration-150 ease-in-out disabled:bg-slate-400 disabled:cursor-not-allowed"
          >
              {isGeneratingTags ? (
                  <><SpinnerIcon /> Đang tìm...</>
              ) : (
                  <><TagsIcon /> <span className="ml-2">Tạo Thẻ Tags</span></>
              )}
          </button>
           {(isGeneratingTags || tags) && (
              <div className="mt-4 p-4 bg-slate-50 border rounded-md relative text-slate-700 text-sm">
                  {isGeneratingTags && !tags && "Đang tạo thẻ tags..."}
                  {tags}
                  {tags && <CopyButton textToCopy={tags} />}
              </div>
          )}
      </div>
    </div>
  );
};
