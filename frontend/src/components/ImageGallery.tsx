// ============================================================
// 🍠 薯信链 - 图片/资料预留区域
// ============================================================

interface ImageSlot { label: string; icon: string; url?: string; }

interface ImageGalleryProps {
  images?: ImageSlot[];
}

const DEFAULT_SLOTS: ImageSlot[] = [
  { label: '产品图片', icon: '🥔' },
  { label: '检测报告', icon: '📄' },
  { label: '实地照片', icon: '📸' },
];

export default function ImageGallery({ images }: ImageGalleryProps) {
  const slots = images && images.length > 0 ? images : DEFAULT_SLOTS;

  return (
    <div className="card p-4">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-base">🖼️</span>
        <h3 className="text-sm font-bold text-gray-800">图片 / 资料</h3>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-1 snap-x snap-mandatory
                      sm:grid sm:grid-cols-3 sm:overflow-visible">
        {slots.map((slot, i) => (
          <div key={i}
            className="shrink-0 w-[120px] snap-start sm:w-auto
                       bg-gray-50 rounded-xl border-2 border-dashed border-gray-200
                       flex flex-col items-center justify-center py-5 px-2 text-center">
            <span className="text-2xl mb-1.5">{slot.icon}</span>
            <p className="text-2xs font-medium text-gray-600">{slot.label}</p>
            {!slot.url && <p className="text-2xs text-gray-400 mt-0.5">暂无图片</p>}
          </div>
        ))}
      </div>

      <p className="text-2xs text-amber-600 mt-2.5 text-center">
        {/* TODO: 对接后端图片上传接口 */}
        TODO: 替换为真实图片和检测报告
      </p>
    </div>
  );
}
