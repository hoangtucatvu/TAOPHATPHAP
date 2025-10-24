
import React from 'react';

const SpinnerIcon: React.FC = () => (
  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>
);

const PenIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>
    </svg>
);

const styleOptions = [
    { value: 'phap-thoai', label: 'Bài giảng pháp (Pháp thoại)', description: 'Giọng điệu uy nghi, từ tốn, có dẫn kinh Phật, giải thích giáo lý, lồng chuyện đời thực.' },
    { value: 'thien-van', label: 'Thiền văn (Văn tĩnh)', description: 'Giọng trầm, nhẹ, giàu hình ảnh thiên nhiên. Không quá lý luận, khơi gợi sự tĩnh tại.' },
    { value: 'tan-van', label: 'Tản văn Phật pháp', description: 'Giọng kể nhẹ nhàng, gần gũi, giàu cảm xúc. Dẫn dắt bằng trải nghiệm đời thường.' },
    { value: 'truyen-ngan', label: 'Truyện Phật giáo ngắn', description: 'Câu chuyện minh họa giáo lý (nhân quả, buông bỏ…), cảm động, gợi suy ngẫm.' },
    { value: 'phap-thoai-hien-dai', label: 'Pháp thoại hiện đại', description: 'Giảng giải Phật pháp theo ngôn ngữ hiện đại, dễ hiểu, dành cho giới trẻ.' },
];

interface TopicInputProps {
  topic: string;
  setTopic: (topic: string) => void;
  duration: number;
  setDuration: (duration: number) => void;
  style: string;
  setStyle: (style: string) => void;
  onGenerate: () => void;
  isLoading: boolean;
}

export const TopicInput: React.FC<TopicInputProps> = ({ topic, setTopic, duration, setDuration, style, setStyle, onGenerate, isLoading }) => (
  <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-6 flex flex-col gap-6 sticky top-20">
    <div>
        <h2 className="text-lg font-semibold text-emerald-800">1. Nhập Chủ Đề</h2>
        <p className="text-sm text-slate-600 mt-1">
          Nhập chủ đề hoặc từ khóa Phật pháp bạn muốn xây dựng nội dung.
        </p>
        <textarea
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Ví dụ: Hơi thở và sự sống..."
          className="w-full mt-3 p-3 border border-slate-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-150 ease-in-out h-28 resize-none"
          disabled={isLoading}
        />
    </div>
    
    <div>
        <h2 className="text-lg font-semibold text-emerald-800">2. Tùy Chỉnh Nội Dung</h2>
        <div className="mt-3 space-y-4">
            <div>
                <label htmlFor="duration" className="block text-sm font-medium text-slate-700">Thời lượng</label>
                <select 
                    id="duration" 
                    value={duration}
                    onChange={(e) => setDuration(Number(e.target.value))}
                    disabled={isLoading}
                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-slate-300 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm rounded-md"
                >
                    <option value={15}>~ 15 phút</option>
                    <option value={30}>~ 30 phút</option>
                    <option value={60}>~ 1 tiếng</option>
                </select>
            </div>
            <div>
                 <label htmlFor="style" className="block text-sm font-medium text-slate-700">Phong cách</label>
                 <select 
                    id="style"
                    value={style}
                    onChange={(e) => setStyle(e.target.value)}
                    disabled={isLoading}
                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-slate-300 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm rounded-md"
                 >
                    {styleOptions.map(opt => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                 </select>
                 <p className="mt-2 text-xs text-slate-500">
                    {styleOptions.find(opt => opt.value === style)?.description}
                 </p>
            </div>
        </div>
    </div>

    <button
      onClick={onGenerate}
      disabled={isLoading || !topic}
      className="w-full flex items-center justify-center bg-emerald-700 text-white font-semibold py-3 px-4 rounded-md hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition duration-150 ease-in-out disabled:bg-slate-400 disabled:cursor-not-allowed"
    >
      {isLoading ? (
        <>
          <SpinnerIcon />
          Đang kiến tạo...
        </>
      ) : (
        <>
          <PenIcon />
          <span className="ml-2">Tạo Nội Dung</span>
        </>
      )}
    </button>
  </div>
);
