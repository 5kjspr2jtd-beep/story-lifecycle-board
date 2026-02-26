export default function StoryToken() {
  return (
    <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 bg-indigo-600 text-white px-3 py-1 rounded-full shadow-lg shadow-indigo-500/30 animate-bounce-once whitespace-nowrap">
      <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
      <span className="text-xs font-bold tracking-wide uppercase">Story</span>
    </div>
  );
}
