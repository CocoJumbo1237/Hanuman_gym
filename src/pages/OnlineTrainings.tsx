import React from "react";
import { Link } from "react-router-dom";
import { PlayCircle, Clock } from "lucide-react";
import { videos } from "../data/videos";

export default function OnlineTrainings() {
  return (
    <div className="py-24 bg-background-dark min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold uppercase mb-4">
            Video <span className="text-primary">Lekce</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Trénuj z pohodlí domova. Připravili jsme pro tebe sérii online lekcí, které tě udrží ve formě, ať jsi kdekoliv.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {videos.map((video, index) => (
            <Link
              key={video.id}
              to={`/video-lekce/${video.id}`}
              className="group bg-background-light rounded-xl overflow-hidden border border-primary/10 hover:border-primary/50 transition-all shadow-lg hover:shadow-primary/10 flex flex-col"
            >
              <div className="relative aspect-video overflow-hidden bg-slate-900">
                <img
                  src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                  <PlayCircle className="w-12 h-12 text-white opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                </div>
                <div className="absolute top-2 left-2 bg-primary text-white text-xs font-bold px-2 py-1 rounded">
                  Lekce {index + 1}
                </div>
                {video.duration && (
                  <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs font-mono px-2 py-1 rounded flex items-center">
                    <Clock className="w-3 h-3 mr-1" />
                    {video.duration}
                  </div>
                )}
              </div>
              <div className="p-5 flex-grow flex flex-col">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                  {video.title}
                </h3>
                <p className="text-slate-400 text-sm line-clamp-2">
                  {video.summary || video.shortDescription}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
