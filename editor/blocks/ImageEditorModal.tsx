import React, { useEffect, useRef, useState } from 'react';
import Cropper from 'cropperjs';

interface ImageEditorModalProps {
  imageSrc: string;
  onConfirm: (croppedImage: string) => void;
  onCancel: () => void;
}

const ImageEditorModal: React.FC<ImageEditorModalProps> = ({ imageSrc, onConfirm, onCancel }) => {
  const imageRef = useRef<HTMLImageElement>(null);
  const cropperRef = useRef<any>(null);
  const [aspectRatio, setAspectRatio] = useState<number>(16 / 9);

  useEffect(() => {
    if (imageRef.current) {
      cropperRef.current = new Cropper(imageRef.current, {
        aspectRatio: aspectRatio,
        viewMode: 2,
        background: false,
        responsive: true,
        autoCropArea: 1,
      } as any);
    }

    return () => {
      cropperRef.current?.destroy();
    };
  }, [imageSrc]);

  const handleAspectRatioChange = (ratio: number) => {
    setAspectRatio(ratio);
    cropperRef.current?.setAspectRatio(ratio);
  };

  const rotate = (deg: number) => cropperRef.current?.rotate(deg);
  const flip = (direction: 'h' | 'v') => {
    const data = cropperRef.current?.getData();
    if (!data) return;
    if (direction === 'h') {
      cropperRef.current?.scaleX((cropperRef.current?.getData().scaleX || 1) * -1);
    } else {
      cropperRef.current?.scaleY((cropperRef.current?.getData().scaleY || 1) * -1);
    }
  };

  const handleConfirm = () => {
    if (cropperRef.current) {
      const canvas = cropperRef.current.getCroppedCanvas({
        width: 1200, 
        height: 675,
        imageSmoothingEnabled: true,
        imageSmoothingQuality: 'high',
      });
      onConfirm(canvas.toDataURL('image/jpeg', 0.9));
    }
  };

  const ControlButton = ({ icon, onClick, label }: { icon: string, onClick: () => void, label: string }) => (
    <button
      type="button"
      onClick={onClick}
      className="p-3 hover:bg-slate-100 rounded-xl text-slate-600 transition-all flex flex-col items-center gap-1 min-w-[64px]"
    >
      <span className="material-icons-outlined">{icon}</span>
      <span className="text-[10px] font-bold uppercase tracking-tighter">{label}</span>
    </button>
  );

  return (
    <div className="fixed inset-0 z-[7500] flex items-center justify-center p-6 bg-slate-900/90 backdrop-blur-sm">
      <div className="bg-white rounded-3xl w-full max-w-5xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-50 text-red-600 rounded-xl flex items-center justify-center">
              <span className="material-icons-outlined">crop</span>
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-800">Advanced Image Editor</h2>
              <p className="text-xs text-slate-400">Crop, adjust and optimize your featured image</p>
            </div>
          </div>
          <button onClick={onCancel} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <span className="material-icons-outlined">close</span>
          </button>
        </div>

        {/* Editor Area */}
        <div className="flex-1 bg-slate-50 p-8 flex items-center justify-center min-h-0 overflow-hidden text-center">
          <div className="max-w-full max-h-full inline-block">
            <img ref={imageRef} src={imageSrc} alt="Edit" className="max-w-full block" />
          </div>
        </div>

        {/* Controls */}
        <div className="p-6 border-t border-slate-100 bg-white space-y-6">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <div className="flex bg-slate-50 p-1.5 rounded-2xl border border-slate-100">
              {[
                { label: '16:9', val: 16/9 },
                { label: '4:3', val: 4/3 },
                { label: '1:1', val: 1 },
                { label: 'Free', val: 0 }
              ].map((r) => (
                <button
                  key={r.label}
                  type="button"
                  onClick={() => handleAspectRatioChange(r.val)}
                  className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
                    aspectRatio === r.val ? 'bg-white shadow-md text-red-600' : 'text-slate-400 hover:text-slate-600'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>

            <div className="h-10 w-px bg-slate-200 mx-2 hidden sm:block"></div>
            
            <div className="flex items-center gap-1">
              <ControlButton icon="rotate_left" onClick={() => rotate(-90)} label="Rotate L" />
              <ControlButton icon="rotate_right" onClick={() => rotate(90)} label="Rotate R" />
              <ControlButton icon="flip" onClick={() => flip('h')} label="Flip H" />
              <ControlButton icon="swap_vert" onClick={() => flip('v')} label="Flip V" />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              onClick={onCancel}
              className="px-6 py-3 text-sm font-bold text-slate-400 hover:text-slate-600 transition-colors"
            >
              Discard Changes
            </button>
            <button
              onClick={handleConfirm}
              className="px-8 py-3 bg-red-600 hover:bg-red-700 text-white rounded-2xl font-bold shadow-lg shadow-red-600/20 transition-all active:scale-95 flex items-center gap-2"
            >
              <span className="material-icons-outlined text-sm">check</span>
              Apply & Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageEditorModal;