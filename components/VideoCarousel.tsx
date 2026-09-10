/* components/VideoCarousel.tsx */
'use client';
import VideoEmbed from './VideoEmbed';

const videos = [
  { id: '5gBz-2_TDc4', title: 'Yvonne’s introduction Ceremony' },
  { id: 'k4Sd1sRQaLg', title: 'Thanks Giving Ceremony' },
  { id: 'eadQ2CCbQeM', title: 'Sofie’s Introduction' },
  { id: 'cn4bxGCpiVk', title: 'Marion Introduces David' },
  { id: 'bF6Ep3eyXxI', title: 'The Karamagis’ Wedding highlight' },
  { id: 'Xf7VrPq1YcQ', title: 'Thanks Giving Event' },
  { id: '5OQSzduEdFM', title: 'Kukyala Highlight' },
];

export default function VideoCarousel() {
  return (
    <div className="w-full overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-black/20 dark:scrollbar-thumb-white/20">
      <div className="flex gap-4 md:gap-6" style={{ minWidth: 'max-content' }}>
        {videos.map((video, idx) => (
          <div key={idx} className="w-70 md:w-100 shrink-0">
            <div className="overflow-hidden shadow-lg">
              <VideoEmbed videoId={video.id} />
            </div>
            <p className="text-center text-secondary text-sm mt-2">{video.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}