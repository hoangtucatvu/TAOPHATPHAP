import React, { useState, useRef, useEffect } from 'react';
import { generateScriptStream, generateThumbnail, generateDescription, generateTags } from './services/geminiService';
import { Header } from './components/Header';
import { TopicInput } from './components/TopicInput';
import { ScriptDisplay } from './components/ScriptDisplay';
import { YouTubeTools } from './components/YouTubeTools';

const App: React.FC = () => {
  // Existing states
  const [topic, setTopic] = useState<string>('');
  const [duration, setDuration] = useState<number>(60);
  const [style, setStyle] = useState<string>('phap-thoai');
  const [script, setScript] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const scriptEndRef = useRef<HTMLDivElement>(null);

  // New states for YouTube tools
  const [thumbnail, setThumbnail] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [tags, setTags] = useState<string>('');
  const [isGeneratingThumbnail, setIsGeneratingThumbnail] = useState<boolean>(false);
  const [isGeneratingDescription, setIsGeneratingDescription] = useState<boolean>(false);
  const [isGeneratingTags, setIsGeneratingTags] = useState<boolean>(false);
  const [youtubeToolsError, setYoutubeToolsError] = useState<string>('');

  const handleGenerate = async () => {
    if (!topic.trim()) {
      setError('Vui lòng nhập chủ đề để bắt đầu.');
      return;
    }

    setIsLoading(true);
    setError('');
    setScript('');
    // Reset YouTube tools when generating a new script
    setThumbnail('');
    setDescription('');
    setTags('');
    setYoutubeToolsError('');

    try {
      await generateScriptStream(topic, duration, style, (chunk) => {
        setScript((prev) => prev + chunk);
      });
    } catch (err) {
      console.error(err);
      setError('Đã xảy ra lỗi khi tạo nội dung. Vui lòng thử lại.');
    } finally {
      setIsLoading(false);
    }
  };

  // New handlers for YouTube tools
  const handleGenerateThumbnail = async () => {
    setIsGeneratingThumbnail(true);
    setYoutubeToolsError('');
    try {
      const imageUrl = await generateThumbnail(topic);
      setThumbnail(imageUrl);
    } catch (err) {
      setYoutubeToolsError('Không thể tạo thumbnail. Vui lòng thử lại.');
    } finally {
      setIsGeneratingThumbnail(false);
    }
  };

  const handleGenerateDescription = async () => {
    setIsGeneratingDescription(true);
    setYoutubeToolsError('');
    try {
      const desc = await generateDescription(topic, script);
      setDescription(desc);
    } catch (err) {
      setYoutubeToolsError('Không thể tạo mô tả. Vui lòng thử lại.');
    } finally {
      setIsGeneratingDescription(false);
    }
  };

  const handleGenerateTags = async () => {
    setIsGeneratingTags(true);
    setYoutubeToolsError('');
    try {
      const tagString = await generateTags(topic, script);
      setTags(tagString);
    } catch (err) {
      setYoutubeToolsError('Không thể tạo thẻ tags. Vui lòng thử lại.');
    } finally {
      setIsGeneratingTags(false);
    }
  };

  useEffect(() => {
    if (isLoading) return;
    scriptEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [script, thumbnail, description, tags, isLoading]);

  return (
    <div className="flex flex-col h-screen font-sans text-slate-800">
      <Header />
      <main className="flex-grow container mx-auto p-4 flex flex-col md:flex-row gap-6 overflow-hidden">
        <div className="w-full md:w-1/3 flex flex-col">
          <TopicInput
            topic={topic}
            setTopic={setTopic}
            duration={duration}
            setDuration={setDuration}
            style={style}
            setStyle={setStyle}
            onGenerate={handleGenerate}
            isLoading={isLoading}
          />
        </div>
        <div className="w-full md:w-2/3 flex flex-col gap-6 overflow-y-auto pb-8">
          <ScriptDisplay script={script} isLoading={isLoading} error={error} />
          {script && !isLoading && !error && (
            <YouTubeTools
              onGenerateThumbnail={handleGenerateThumbnail}
              onGenerateDescription={handleGenerateDescription}
              onGenerateTags={handleGenerateTags}
              thumbnail={thumbnail}
              description={description}
              tags={tags}
              isGeneratingThumbnail={isGeneratingThumbnail}
              isGeneratingDescription={isGeneratingDescription}
              isGeneratingTags={isGeneratingTags}
              error={youtubeToolsError}
            />
          )}
          <div ref={scriptEndRef} />
        </div>
      </main>
    </div>
  );
};

export default App;
