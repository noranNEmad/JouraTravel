import React, { useState, useEffect } from 'react';
import { 
  Play, Pause, Volume2, VolumeX, Maximize2, ExternalLink, 
  Sparkles, Compass, Plus, X, Heart, MessageCircle, Share2, 
  ChevronRight, ChevronLeft, Film, Eye, CheckCircle2
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const DEFAULT_ENTERTAINMENT_VIDEOS = [
  {
    id: 'vid-fb-3482226018615376',
    title: 'Welcome to Joura Travel - انسى برامج السياحة التقليدية ✈️💙',
    category: 'featured',
    isOfficialReel: true,
    destination: 'Joura Travel - تجارب سفر استثنائية',
    duration: '0:45',
    likes: '4.9k',
    views: '42.3k',
    description: 'Welcome to "Joura Travel" Where every journey is designed around you. 💙✈️ انسى برامج السياحة التقليدية وعيش تجربة سفر فندقية وترفيهية مريحة وممتعة من أول لحظة.',
    poster: '/videos/reel-welcome.jpg',
    localVideoUrl: '/videos/reel-3482226018615376.mp4',
    videoEmbedUrl: 'https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F3482226018615376%2F&show_text=false&width=267',
    facebookPostUrl: 'https://www.facebook.com/reel/3482226018615376',
    instagramUrl: 'https://www.instagram.com/joura_travel/'
  },
  {
    id: 'vid-1',
    title: 'رحلة اليخت وسنوركلينج رأس محمد',
    category: 'marine',
    destination: 'شرم الشيخ - البحر الأحمر',
    duration: '1:15',
    likes: '1.4k',
    views: '12.8k',
    description: 'أجمل جولة بحرية في شرم الشيخ، سباحة وسنوركلينج بين أندر الشعاب المرجانية والأسماك الملونة مع وجبة غداء فاخرة على ظهر اليخت.',
    poster: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80',
    localVideoUrl: '/videos/reel-3482226018615376.mp4',
    videoEmbedUrl: 'https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F3482226018615376%2F&show_text=false&width=267',
    facebookPostUrl: 'https://www.facebook.com/profile.php?id=61591247588071',
    instagramUrl: 'https://www.instagram.com/joura_travel/'
  },
  {
    id: 'vid-2',
    title: 'سفاري البيتش باجي وسهرة وادي جني والعشاء البدوي',
    category: 'safari',
    destination: 'دهب - جنوب سيناء',
    duration: '0:58',
    likes: '2.1k',
    views: '18.4k',
    description: 'إثارة لا توصف في دروب جبال سيناء بالبيتش باجي وقت الغروب، تليها سهرة بدوية مع الشاي على الفحم والمشويات تحت أضواء النجوم.',
    poster: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80',
    localVideoUrl: '/videos/reel-3482226018615376.mp4',
    videoEmbedUrl: 'https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F3482226018615376%2F&show_text=false&width=267',
    facebookPostUrl: 'https://www.facebook.com/profile.php?id=61591247588071',
    instagramUrl: 'https://www.instagram.com/joura_travel/'
  },
  {
    id: 'vid-3',
    title: 'مغامرة الغطس الحر في البلو هول',
    category: 'marine',
    destination: 'دهب - Blue Hole',
    duration: '1:42',
    likes: '3.6k',
    views: '26.9k',
    description: 'أعظم موقع غوص وسنوركلينج في العالم، مياه كريستالية وعمق مذهل يجمع عشاق المغامرة من كل أنحاء الأرض مع مشرفين ومحترفين معتمدين.',
    poster: 'https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?auto=format&fit=crop&w=800&q=80',
    localVideoUrl: '/videos/reel-3482226018615376.mp4',
    videoEmbedUrl: 'https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F3482226018615376%2F&show_text=false&width=267',
    facebookPostUrl: 'https://www.facebook.com/profile.php?id=61591247588071',
    instagramUrl: 'https://www.instagram.com/joura_travel/'
  },
  {
    id: 'vid-4',
    title: 'سحر بحيرات الملح وسفاري بحر الرمال العظيم',
    category: 'safari',
    destination: 'واحة سيوة - الصحراء الغربية',
    duration: '1:30',
    likes: '4.2k',
    views: '34.1k',
    description: 'تجربة الطفو الخيالية في بحيرات الملح الفيروزية، تزلج الرمال (Sandboarding)، والمبيت في أحضان واحة النخيل وعيون المياه الكبريتية.',
    poster: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=800&q=80',
    localVideoUrl: '/videos/reel-3482226018615376.mp4',
    videoEmbedUrl: 'https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F3482226018615376%2F&show_text=false&width=267',
    facebookPostUrl: 'https://www.facebook.com/profile.php?id=61591247588071',
    instagramUrl: 'https://www.instagram.com/joura_travel/'
  },
  {
    id: 'vid-5',
    title: 'عروض الدولفين والألعاب المائية أكوا بارك',
    category: 'family',
    destination: 'شرم الشيخ - خليج نعمة',
    duration: '1:05',
    likes: '1.8k',
    views: '15.2k',
    description: 'أجواء عائلية ممتعة مع عروض الدلافين الذكية والسباحة معها، وأكبر ألعاب مائية في شرم الشيخ لجميع الأعمار.',
    poster: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    localVideoUrl: '/videos/reel-3482226018615376.mp4',
    videoEmbedUrl: 'https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F3482226018615376%2F&show_text=false&width=267',
    facebookPostUrl: 'https://www.facebook.com/profile.php?id=61591247588071',
    instagramUrl: 'https://www.instagram.com/joura_travel/'
  },
  {
    id: 'vid-6',
    title: 'أجواء نايل كروز الفاخرة وسحر الغروب بين الأقصر وأسوان',
    category: 'family',
    destination: 'نهر النيل - الأقصر وأسوان',
    duration: '2:10',
    likes: '2.9k',
    views: '22.0k',
    description: 'إبحار ملكي في هدوء النيل الخالد، زيارة معبد فيلة ووادي الملوك والكرنك، وحفلات الجلابية وسهرات العشاء الفلكلورية.',
    poster: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=800&q=80',
    localVideoUrl: '/videos/reel-3482226018615376.mp4',
    videoEmbedUrl: 'https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F3482226018615376%2F&show_text=false&width=267',
    facebookPostUrl: 'https://www.facebook.com/profile.php?id=61591247588071',
    instagramUrl: 'https://www.instagram.com/joura_travel/'
  }
];

export default function EntertainmentVideosSection({
  facebookUrl = "https://www.facebook.com/profile.php?id=61591247588071&ref=PROFILE_EDIT_xav_ig_profile_page_web#",
  instagramUrl = "https://www.instagram.com/joura_travel/"
}) {
  const { isRtl, t } = useLanguage();
  const [videos, setVideos] = useState(() => {
    try {
      const saved = localStorage.getItem('joura_entertainment_videos_v5');
      return saved ? JSON.parse(saved) : DEFAULT_ENTERTAINMENT_VIDEOS;
    } catch {
      return DEFAULT_ENTERTAINMENT_VIDEOS;
    }
  });

  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New video form state
  const [newTitle, setNewTitle] = useState('');
  const [newDestination, setNewDestination] = useState('');
  const [newVideoUrl, setNewVideoUrl] = useState('');
  const [newCategory, setNewCategory] = useState('marine');
  const [newDescription, setNewDescription] = useState('');

  const categories = [
    { id: 'all', label: t('videosTabAll') },
    { id: 'featured', label: t('videosTabFeatured') },
    { id: 'marine', label: t('videosTabMarine') },
    { id: 'safari', label: t('videosTabSafari') },
    { id: 'family', label: t('videosTabFamily') }
  ];

  const filteredVideos = activeCategory === 'all' 
    ? videos 
    : videos.filter(v => v.category === activeCategory);

  const handleAddVideo = (e) => {
    e.preventDefault();
    if (!newTitle || !newVideoUrl) return;

    let embed = newVideoUrl;
    // Helper to transform standard YouTube / YouTube Shorts URLs to nocookie embed
    if (newVideoUrl.includes('youtube.com/shorts/') || newVideoUrl.includes('youtu.be/') || newVideoUrl.includes('youtube.com/watch?v=')) {
      const idMatch = newVideoUrl.match(/(?:shorts\/|youtu\.be\/|watch\?v=)([A-Za-z0-9_-]{11})/);
      if (idMatch && idMatch[1]) {
        embed = `https://www.youtube-nocookie.com/embed/${idMatch[1]}?autoplay=1&mute=0&rel=0`;
      }
    } else if (newVideoUrl.includes('facebook.com/reel/') || newVideoUrl.includes('facebook.com/watch')) {
      embed = `https://www.facebook.com/plugins/video.php?height=476&href=${encodeURIComponent(newVideoUrl)}&show_text=false&width=267`;
    }

    const newEntry = {
      id: `vid-${Date.now()}`,
      title: newTitle,
      category: newCategory,
      destination: newDestination || 'رحلات جورا ترافيل',
      duration: '1:00',
      likes: '1.0k',
      views: '5.0k',
      description: newDescription || 'فيديو مميز من أنشطة ومغامرات جورا ترافيل.',
      poster: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80',
      videoEmbedUrl: embed,
      facebookPostUrl: facebookUrl,
      instagramUrl: instagramUrl
    };

    const updated = [newEntry, ...videos];
    setVideos(updated);
    try {
      localStorage.setItem('joura_entertainment_videos', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }

    // Reset & close
    setNewTitle('');
    setNewDestination('');
    setNewVideoUrl('');
    setNewDescription('');
    setIsAddModalOpen(false);
  };

  return (
    <section id="entertainment" className={`py-20 bg-slate-900 text-white font-['Cairo',sans-serif] relative overflow-hidden ${isRtl ? 'text-right' : 'text-left'}`}>
      
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#d4af37]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-white/10 pb-8">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-black text-[#d4af37] bg-white/5 border border-[#d4af37]/30 px-3.5 py-1.5 rounded-full mb-3 shadow-inner">
              <Film className="w-3.5 h-3.5 text-[#d4af37]" />
              <span>{t('videosBadge')}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-white mb-2 leading-tight">
              {t('videosTitle1')} <span className="text-[#d4af37]">Joura Travel</span>
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm max-w-2xl leading-relaxed">
              {t('videosSubtitle')}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {/* Direct Link to Facebook Page */}
            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#1877F2] hover:bg-blue-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-blue-500/20 transition transform hover:-translate-y-0.5 cursor-pointer"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              <span>{t('videosPageBtn')}</span>
              <ExternalLink className="w-3 h-3 text-white/70" />
            </a>

            {/* Direct Link to Instagram Reels */}
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 hover:opacity-90 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-lg transition transform hover:-translate-y-0.5 cursor-pointer"
            >
              <span>{t('videosReelsBtn')}</span>
              <ExternalLink className="w-3 h-3 text-white/70" />
            </a>

            {/* Add Video Button */}
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-[#d4af37] border border-[#d4af37]/40 font-bold text-xs px-3.5 py-2.5 rounded-xl transition cursor-pointer"
              title={isRtl ? "إضافة فيديو من صفحة فيسبوك أو إنستجرام" : "Add video from Facebook or Instagram"}
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">{t('videosAddBtn')}</span>
            </button>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-[#d4af37] text-slate-950 shadow-lg shadow-amber-500/20 font-black'
                  : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white border border-white/5'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Video Cards Grid (Shorts / Reels Aspect Ratio 9:14) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
          {filteredVideos.map((vid) => (
            <div
              key={vid.id}
              onClick={() => setSelectedVideo(vid)}
              className="group relative rounded-3xl overflow-hidden bg-slate-950 border border-white/10 hover:border-[#d4af37] transition-all duration-300 transform hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-amber-500/10 cursor-pointer flex flex-col aspect-9/14"
            >
              {/* Poster Image */}
              <img 
                src={vid.poster} 
                alt={vid.title}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />

              {/* Gradient Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-90 group-hover:opacity-80 transition-opacity" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-transparent" />

              {/* Top Badges */}
              <div className="absolute top-3 inset-x-3 flex items-center justify-between z-10">
                <span className={`text-[10px] font-black backdrop-blur-md px-2.5 py-0.5 rounded-full ${
                  vid.isOfficialReel 
                    ? 'bg-[#1877F2] text-white border border-blue-400 shadow-md flex items-center gap-1' 
                    : 'bg-black/60 text-[#d4af37] border border-[#d4af37]/30'
                }`}>
                  {vid.isOfficialReel && <span>⭐ ريل فيسبوك</span>}
                  <span>{vid.duration}</span>
                </span>

                <div className="flex items-center gap-1 text-[10px] font-bold text-white/90 bg-black/50 backdrop-blur-md px-2 py-0.5 rounded-full">
                  <Eye className="w-3 h-3 text-amber-400" />
                  <span>{vid.views}</span>
                </div>
              </div>

              {/* Big Center Play Button */}
              <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                <div className="w-12 h-12 rounded-full bg-red-600/90 text-white flex items-center justify-center shadow-xl border-2 border-white/80 group-hover:scale-125 transition-transform duration-300 group-hover:bg-red-600">
                  <Play className="w-5 h-5 fill-white ml-0.5" />
                </div>
              </div>

              {/* Bottom Details */}
              <div className="absolute bottom-3 inset-x-3 z-10 text-right">
                <span className="text-[10px] font-bold text-amber-400/90 line-clamp-1 mb-1 block">
                  📍 {vid.destination}
                </span>
                <h3 className="font-black text-xs text-white leading-snug line-clamp-2 drop-shadow-md group-hover:text-[#d4af37] transition">
                  {vid.title}
                </h3>

                <div className="mt-2.5 pt-2 border-t border-white/10 flex items-center justify-between text-[10px] text-slate-300">
                  <span className="flex items-center gap-1 text-red-400 font-bold">
                    <Heart className="w-3 h-3 fill-red-400" /> {vid.likes}
                  </span>
                  <span className="text-[#d4af37] group-hover:underline flex items-center gap-1 font-bold">
                    تشغيل الفيديو ▶
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Bottom Callout Banner */}
        <div className={`mt-14 bg-gradient-to-r from-blue-950 via-[#071a33] to-slate-900 rounded-3xl p-6 sm:p-8 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6 ${isRtl ? 'text-right' : 'text-left'}`}>
          <div>
            <h4 className="font-black text-lg text-white mb-1 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#d4af37]" />
              <span>{isRtl ? 'هل تريد مشاهدة كواليس وتغطيات رحلاتنا اليومية؟' : 'Want to see behind-the-scenes & daily trip highlights?'}</span>
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed max-w-xl">
              {isRtl 
                ? 'ننشر يومياً ستوريز وفيديوهات حية من قلب مدن مصر الساحرة ومن رحلات العمرة وسفاري وادي جني وشواطئ شرم الشيخ ودهب.'
                : 'We post daily stories and live footage from Egypt destinations, Umrah journeys, desert safaris, and beach getaways.'}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#1877F2] hover:bg-blue-600 text-white font-black text-xs px-5 py-3 rounded-2xl shadow-lg transition transform hover:-translate-y-0.5 cursor-pointer"
            >
              <span>{isRtl ? 'متابعة صفحة الفيسبوك' : 'Follow Facebook Page'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 hover:opacity-95 text-white font-black text-xs px-5 py-3 rounded-2xl shadow-lg transition transform hover:-translate-y-0.5 cursor-pointer"
            >
              <span>{isRtl ? 'إنستجرام ريلز' : 'Instagram Reels'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

      </div>

      {/* Interactive Video Player Modal (Shorts / Reels Experience) */}
      {selectedVideo && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
          onClick={() => setSelectedVideo(null)}
        >
          <div 
            className="relative w-full max-w-[420px] max-h-[96vh] bg-slate-950 rounded-3xl overflow-hidden shadow-2xl border border-white/20 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-3.5 bg-slate-900 border-b border-white/10 text-white shrink-0">
              <div className="text-right">
                <span className="text-[10px] text-[#d4af37] font-bold block">
                  📍 {selectedVideo.destination}
                </span>
                <h3 className="font-black text-xs sm:text-sm text-white line-clamp-1">
                  {selectedVideo.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={selectedVideo.facebookPostUrl || facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-bold bg-[#1877F2] hover:bg-blue-600 text-white px-2.5 py-1.5 rounded-xl transition"
                >
                  <span>عرض في فيسبوك</span>
                  <ExternalLink className="w-3 h-3" />
                </a>

                <button
                  type="button"
                  onClick={() => setSelectedVideo(null)}
                  className="p-1 rounded-full hover:bg-white/10 text-white transition cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Video Player Container (True 9:16 Vertical Reel, Full View Without Any Cropping) */}
            <div className="relative aspect-9/16 max-h-[66vh] bg-black flex items-center justify-center overflow-hidden shrink-0">
              {selectedVideo.localVideoUrl || !selectedVideo.videoEmbedUrl ? (
                <video
                  src={selectedVideo.localVideoUrl || '/videos/reel-3482226018615376.mp4'}
                  poster={selectedVideo.poster}
                  controls
                  autoPlay
                  playsInline
                  loop
                  className="w-full h-full object-contain bg-black"
                />
              ) : (
                <iframe
                  src={selectedVideo.videoEmbedUrl}
                  title={selectedVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  scrolling="no"
                  frameBorder="0"
                  className="w-full h-full border-0 object-contain"
                />
              )}
            </div>

            {/* Modal Footer Description */}
            <div className="p-3.5 bg-slate-900 border-t border-white/10 text-right overflow-y-auto">
              <p className="text-[11px] text-slate-300 leading-relaxed mb-2">
                {selectedVideo.description}
              </p>

              <div className="flex items-center justify-between text-xs pt-2 border-t border-white/5">
                <div className="flex items-center gap-4 text-slate-400">
                  <span className="flex items-center gap-1 text-red-400 font-bold">
                    <Heart className="w-3.5 h-3.5 fill-red-400" /> {selectedVideo.likes}
                  </span>
                  <span className="flex items-center gap-1 text-amber-400 font-bold">
                    <Eye className="w-3.5 h-3.5" /> {selectedVideo.views} مشاهدة
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={selectedVideo.instagramUrl || instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-bold text-pink-400 hover:text-pink-300 transition flex items-center gap-1"
                  >
                    <span>فتح في إنستجرام</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Add New Video Modal for Admin / Page */}
      {isAddModalOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setIsAddModalOpen(false)}
        >
          <div 
            className="relative max-w-md w-full bg-slate-900 rounded-3xl p-6 shadow-2xl border border-white/15 text-right text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-5 border-b border-white/10 pb-3">
              <h3 className="font-black text-base text-white flex items-center gap-2">
                <Plus className="w-4 h-4 text-[#d4af37]" />
                <span>إضافة فيديو ترفيهي من صفحة فيسبوك أو إنستجرام</span>
              </h3>
              <button 
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 rounded-full hover:bg-white/10 text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddVideo} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-300 mb-1">عنوان الفيديو / النشاط الترفيهي *</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: رحلة اليخت في شرم الشيخ وسهرة المشويات"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full bg-slate-800 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#d4af37]"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-300 mb-1">الوجهة أو المكان</label>
                <input
                  type="text"
                  placeholder="مثال: دهب - وادي جني"
                  value={newDestination}
                  onChange={(e) => setNewDestination(e.target.value)}
                  className="w-full bg-slate-800 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#d4af37]"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-300 mb-1">تصنيف الفيديو</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="w-full bg-slate-800 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#d4af37]"
                >
                  <option value="marine">رحلات اليخت والبحر</option>
                  <option value="safari">سفاري ومغامرات</option>
                  <option value="family">ترفيه وعائلي</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-300 mb-1">رابط الفيديو (Facebook / YouTube / Instagram) *</label>
                <input
                  type="url"
                  required
                  placeholder="ضع رابط الفيديو أو الـ Reel هنا"
                  value={newVideoUrl}
                  onChange={(e) => setNewVideoUrl(e.target.value)}
                  className="w-full bg-slate-800 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#d4af37]"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-300 mb-1">وصف مختصر للنشاط</label>
                <textarea
                  rows="2"
                  placeholder="اكتب نبذة عن التجربة الترفيهية..."
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  className="w-full bg-slate-800 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#d4af37]"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold transition cursor-pointer"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-xl bg-[#d4af37] hover:bg-amber-400 text-slate-950 font-black transition cursor-pointer shadow-lg"
                >
                  حفظ ونشر الفيديو
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </section>
  );
}
