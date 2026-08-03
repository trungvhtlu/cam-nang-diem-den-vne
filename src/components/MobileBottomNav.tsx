import React from 'react';
import { Home, Compass, MessageSquare } from 'lucide-react';

interface MobileBottomNavProps {
  commentsCount: number;
  onJumpToComments: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  commentsCount,
  onJumpToComments
}) => {
  return (
    <nav 
      aria-label="Thanh công cụ thao tác trên thiết bị di động"
      className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-stone-200 px-4 py-2 sm:hidden flex items-center justify-around shadow-lg"
    >
      <a
        href="#vnexpress-home"
        className="flex flex-col items-center text-stone-600 hover:text-red-700 transition py-1"
        aria-label="Trang chủ VnExpress"
      >
        <Home className="w-5 h-5" />
        <span className="text-[10px] font-bold mt-0.5">Trang chủ</span>
      </a>

      <a
        href="#du-lich"
        className="flex flex-col items-center text-red-700 font-bold transition py-1"
        aria-label="Chuyên mục Du lịch"
      >
        <Compass className="w-5 h-5" />
        <span className="text-[10px] mt-0.5">Du lịch</span>
      </a>

      <button
        onClick={onJumpToComments}
        className="flex flex-col items-center text-stone-600 hover:text-red-700 transition py-1 relative cursor-pointer"
        aria-label={`Ý kiến bình luận, hiện có ${commentsCount} bình luận`}
      >
        <MessageSquare className="w-5 h-5" />
        <span className="text-[10px] font-bold mt-0.5">Ý kiến</span>
        <span className="absolute top-0 right-2 w-4 h-4 rounded-full bg-red-700 text-white text-[10px] font-extrabold flex items-center justify-center">
          {commentsCount}
        </span>
      </button>
    </nav>
  );
};
