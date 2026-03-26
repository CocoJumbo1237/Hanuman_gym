import React, { useRef, useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft, PlayCircle, Clock, Info, Lightbulb, Dumbbell, Star, ChevronDown } from "lucide-react";
import YouTube, { YouTubeProps } from "react-youtube";
import { videos } from "../data/videos";

const CategoryAccordion = ({ 
  segments, 
  title, 
  icon, 
  colorClass, 
  onSegmentClick, 
  defaultOpen = false 
}: { 
  segments: any[] | undefined, 
  title: string, 
  icon: React.ReactNode, 
  colorClass: string, 
  onSegmentClick: (time: string) => void, 
  defaultOpen?: boolean 
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  if (!segments || segments.length === 0) return null;
  
  return (
    <div className="border border-primary/10 rounded-2xl overflow-hidden bg-background-light">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-6 hover:bg-slate-800/50 transition-colors"
      >
        <h2 className="text-2xl font-bold flex items-center gap-3 m-0">
          {icon} {title}
        </h2>
        <ChevronDown className={`w-6 h-6 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      
      {isOpen && (
        <div className="p-6 pt-0 space-y-4">
          <div className="h-px w-full bg-primary/10 mb-6"></div>
          {segments.map((segment, idx) => (
            <button 
              key={idx} 
              onClick={() => onSegmentClick(segment.time)}
              className={`w-full text-left flex flex-col sm:flex-row gap-4 p-5 rounded-xl border ${colorClass} transition-all hover:bg-opacity-80 hover:scale-[1.01] cursor-pointer group`}
            >
              <div className="flex items-center gap-3 sm:w-32 shrink-0">
                <span className="bg-background-dark text-slate-300 font-mono text-sm px-2 py-1 rounded border border-slate-700 group-hover:border-primary/50 group-hover:text-primary transition-colors">
                  {segment.time}
                </span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1 group-hover:text-primary transition-colors">{segment.title}</h3>
                <p className="text-slate-400 text-sm">{segment.content}</p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default function OnlineTrainingDetail() {
  const { id } = useParams<{ id: string }>();
  const video = videos.find((v) => v.id === id);
  const videoIndex = videos.findIndex((v) => v.id === id);
  const playerRef = useRef<any>(null);

  if (!video) {
    return <Navigate to="/video-lekce" replace />;
  }

  const nextVideo = videoIndex < videos.length - 1 ? videos[videoIndex + 1] : null;
  const prevVideo = videoIndex > 0 ? videos[videoIndex - 1] : null;

  const getSegmentIcon = (type: string) => {
    switch (type) {
      case 'explaining': return <Info className="w-5 h-5 text-blue-400" />;
      case 'wisdom': return <Lightbulb className="w-5 h-5 text-yellow-400" />;
      case 'training': return <Dumbbell className="w-5 h-5 text-red-400" />;
      case 'tip': return <Star className="w-5 h-5 text-green-400" />;
      default: return <PlayCircle className="w-5 h-5 text-slate-400" />;
    }
  };

  const getSegmentColor = (type: string) => {
    switch (type) {
      case 'explaining': return 'border-blue-400/20 bg-blue-400/5';
      case 'wisdom': return 'border-yellow-400/20 bg-yellow-400/5';
      case 'training': return 'border-red-400/20 bg-red-400/5';
      case 'tip': return 'border-green-400/20 bg-green-400/5';
      default: return 'border-slate-400/20 bg-slate-400/5';
    }
  };

  const onReady: YouTubeProps['onReady'] = (event) => {
    playerRef.current = event.target;
  };

  const parseTimeToSeconds = (timeStr: string) => {
    const parts = timeStr.split(':').map(Number);
    if (parts.length === 3) {
      return parts[0] * 3600 + parts[1] * 60 + parts[2];
    } else if (parts.length === 2) {
      return parts[0] * 60 + parts[1];
    }
    return 0;
  };

  const handleSegmentClick = (timeStr: string) => {
    if (playerRef.current) {
      const seconds = parseTimeToSeconds(timeStr);
      playerRef.current.seekTo(seconds, true);
      playerRef.current.playVideo();
      
      // Scroll to video player
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="py-24 bg-background-dark min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/video-lekce"
          className="inline-flex items-center text-primary hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" /> Zpět na všechny tréninky
        </Link>

        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-primary text-white text-sm font-bold px-3 py-1 rounded uppercase tracking-wider">
              Lekce {videoIndex + 1}
            </span>
            {video.duration && (
              <span className="flex items-center text-slate-400 text-sm font-medium bg-slate-800 px-3 py-1 rounded">
                <Clock className="w-4 h-4 mr-2" />
                {video.duration}
              </span>
            )}
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
            {video.title}
          </h1>
        </div>

        <div className="rounded-2xl overflow-hidden shadow-2xl border border-primary/20 bg-background-light p-2 mb-12">
          <div className="aspect-video w-full rounded-xl overflow-hidden bg-black">
            <YouTube 
              videoId={video.id} 
              opts={{
                width: '100%',
                height: '100%',
                playerVars: {
                  rel: 0,
                  autoplay: 0,
                },
              }}
              onReady={onReady}
              className="w-full h-full"
              iframeClassName="w-full h-full"
            />
          </div>
        </div>

        <div className="bg-background-light border border-primary/10 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold mb-4">O tomto tréninku</h2>
          <div className="prose prose-invert max-w-none text-slate-300">
            <p>{video.summary || video.fullText}</p>
          </div>
        </div>

        {video.categories && (
          <div className="mb-12 space-y-6">
            <CategoryAccordion 
              segments={video.categories.training} 
              title="Trénink" 
              icon={<Dumbbell className="w-6 h-6 text-red-400" />} 
              colorClass="border-red-400/20 bg-red-400/5"
              onSegmentClick={handleSegmentClick}
            />
            <CategoryAccordion 
              segments={video.categories.teorie} 
              title="Teorie" 
              icon={<Info className="w-6 h-6 text-blue-400" />} 
              colorClass="border-blue-400/20 bg-blue-400/5"
              onSegmentClick={handleSegmentClick}
            />
            <CategoryAccordion 
              segments={video.categories.tips} 
              title="Tipy" 
              icon={<Star className="w-6 h-6 text-green-400" />} 
              colorClass="border-green-400/20 bg-green-400/5"
              onSegmentClick={handleSegmentClick}
            />
            <CategoryAccordion 
              segments={video.categories.wisdom} 
              title="Moudra" 
              icon={<Lightbulb className="w-6 h-6 text-yellow-400" />} 
              colorClass="border-yellow-400/20 bg-yellow-400/5"
              onSegmentClick={handleSegmentClick}
            />
          </div>
        )}

        {video.segments && video.segments.length > 0 && !video.categories && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Obsah lekce</h2>
            <div className="space-y-4">
              {video.segments.map((segment, idx) => (
                <button 
                  key={idx} 
                  onClick={() => handleSegmentClick(segment.time)}
                  className={`w-full text-left flex flex-col sm:flex-row gap-4 p-5 rounded-xl border ${getSegmentColor(segment.type || '')} transition-all hover:bg-opacity-80 hover:scale-[1.01] cursor-pointer group`}
                >
                  <div className="flex items-center gap-3 sm:w-32 shrink-0">
                    <span className="bg-background-dark text-slate-300 font-mono text-sm px-2 py-1 rounded border border-slate-700 group-hover:border-primary/50 group-hover:text-primary transition-colors">
                      {segment.time}
                    </span>
                    {getSegmentIcon(segment.type || '')}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1 group-hover:text-primary transition-colors">{segment.title}</h3>
                    <p className="text-slate-400 text-sm">{segment.content}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8 border-t border-slate-800">
          {prevVideo ? (
            <Link
              to={`/video-lekce/${prevVideo.id}`}
              className="flex items-center gap-2 text-slate-400 hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-5 h-5" /> Předchozí lekce
            </Link>
          ) : (
            <div></div>
          )}
          
          {nextVideo ? (
            <Link
              to={`/video-lekce/${nextVideo.id}`}
              className="flex items-center gap-2 text-slate-400 hover:text-primary transition-colors"
            >
              Další lekce <PlayCircle className="w-5 h-5" />
            </Link>
          ) : (
            <div></div>
          )}
        </div>
      </div>
    </div>
  );
}
