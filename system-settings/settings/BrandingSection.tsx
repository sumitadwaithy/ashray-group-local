import React, { useState, useCallback } from "react";
import Cropper from "react-easy-crop";
import { Upload, Image as ImageIcon, Sparkles, X, RotateCw } from "lucide-react";
import { useBranding } from "../../BrandingContext";

interface BrandingSectionProps {
  data: {
    siteTitle: string;
    primaryLogoLight: string | null;
    primaryLogoDark: string | null;
    favicon: string | null;
    footerDescription?: string;
  };
  onChange: (data: any) => void;
}

const BrandingSection: React.FC<BrandingSectionProps> = ({ data, onChange }) => {
  const { updateBranding } = useBranding();
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [currentField, setCurrentField] = useState<string | null>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<any>(null);
  const MAX_FOOTER_LENGTH = 180;


  const handleTextChange = (field: string, value: string) => {
    onChange({ [field]: value });
    updateBranding({ [field]: value });
  };

  const handleFileSelect = (field: string, file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      setImageSrc(reader.result as string);
      setCurrentField(field);
      setZoom(1);
      setRotation(0);
    };
    reader.readAsDataURL(file);
  };

  const getCroppedImg = async (
  imageSrc: string,
  pixelCrop: any,
  rotation = 0
) => {
  const image = new Image();
  image.src = imageSrc;

  await new Promise((resolve) => {
    image.onload = resolve;
  });

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  if (!ctx) return null;

  canvas.width = pixelCrop.width;
  canvas.height = pixelCrop.height;

  ctx.save();
  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.rotate((rotation * Math.PI) / 180);
  ctx.drawImage(
    image,
    pixelCrop.x,
    pixelCrop.y,
    pixelCrop.width,
    pixelCrop.height,
    -pixelCrop.width / 2,
    -pixelCrop.height / 2,
    pixelCrop.width,
    pixelCrop.height
  );
  ctx.restore();

  return canvas.toDataURL("image/png");
};

  const handleSaveCroppedImage = async () => {
  if (!imageSrc || !currentField || !croppedAreaPixels) return;

  const croppedImage = await getCroppedImg(
    imageSrc,
    croppedAreaPixels,
    rotation
  );

  if (!croppedImage) return;

  onChange({ [currentField]: croppedImage });
  updateBranding({ [currentField]: croppedImage });

  setImageSrc(null);
  setCurrentField(null);
};

  const AssetFrame = ({
    label,
    value,
    field,
    description
  }: {
    label: string;
    value: string | null;
    field: string;
    description: string;
  }) => (
    <div className="flex flex-col space-y-3 w-full">
  <div className="flex items-center justify-between px-1 min-h-[24px]">
    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
      {label}
    </h4>

    {value && (
      <button
        onClick={() => {
          onChange({ [field]: null });
          updateBranding({ [field]: null });
        }}
        className="text-xs text-rose-500 hover:text-rose-700 font-semibold flex items-center gap-1"
      >
        <X className="w-3 h-3" /> Remove
      </button>
    )}
  </div>

  <label
    className={`relative h-32 w-full rounded-2xl border-2 border-dashed flex items-center justify-center transition cursor-pointer overflow-hidden ${
      value
        ? "border-transparent bg-slate-100"
        : "border-slate-300 bg-slate-50 hover:bg-slate-100"
    }`}
  >
    <input
      type="file"
      accept="image/*"
      className="hidden"
      onChange={(e) => {
        if (!e.target.files) return;
        handleFileSelect(field, e.target.files[0]);
      }}
    />

    {value ? (
      <img
        src={value}
        alt={label}
        className="h-16 w-auto object-contain"
      />
    ) : (
      <div className="flex flex-col items-center space-y-2 text-slate-400">
        <ImageIcon className="w-8 h-8 opacity-30" />
        <span className="text-xs font-semibold uppercase tracking-wider">
          Upload
        </span>
      </div>
    )}
  </label>

  <p className="text-xs text-slate-400">{description}</p>
</div>
  );

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-8">

      {/* WEBSITE NAME */}
      <div className="space-y-3">
        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
          Website Name
        </label>
        <div className="relative">
          <input
            type="text"
            value={data.siteTitle}
            onChange={(e) => handleTextChange("siteTitle", e.target.value)}
            className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 font-semibold"
          />
          <Sparkles className="absolute right-4 top-4 w-4 h-4 text-slate-300" />
        </div>
      </div>

      {/* FOOTER DESCRIPTION */}
<div className="space-y-3">
  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
    Footer Description
  </label>

  <textarea
    value={data.footerDescription || ""}
    onChange={(e) => {
      const value = e.target.value.slice(0, MAX_FOOTER_LENGTH);
      handleTextChange("footerDescription", value);
    }}
    rows={4}
    maxLength={MAX_FOOTER_LENGTH}
    className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 font-semibold resize-none"
    placeholder="Short description shown in footer (max 180 characters)"
  />

  <div className="text-xs text-slate-400 text-right">
    {(data.footerDescription?.length || 0)}/{MAX_FOOTER_LENGTH} characters
  </div>
</div>


      {/* BRAND ASSETS */}
      <div className="pt-6 border-t border-slate-100">
        <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-5">
          Brand Assets
        </h5>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">

          <AssetFrame
            label="Logo (Primary)"
            field="primaryLogoLight"
            value={data.primaryLogoLight}
            description="Used on white sections"
          />

          <AssetFrame
            label="Logo (Dark)"
            field="primaryLogoDark"
            value={data.primaryLogoDark}
            description="Used on dark sections"
          />

          <AssetFrame
            label="Favicon"
            field="favicon"
            value={data.favicon}
            description="Browser tab icon"
          />

        </div>
      </div>

      {/* IMAGE EDITOR MODAL */}
      {imageSrc && (
        <div className="fixed inset-0 bg-black/70 z-[9999] flex items-center justify-center">
          <div className="bg-white p-6 rounded-2xl w-[500px] space-y-4">
            <div className="relative h-64 bg-gray-100">
              <Cropper
                image={imageSrc}
                crop={crop}
                zoom={zoom}
                rotation={rotation}
                aspect={1}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={(_, croppedPixels) => setCroppedAreaPixels(croppedPixels)}
              />
              <input
                type="range"
                min={1}
                max={3}
                step={0.1}
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="w-full"
              />
            </div>

            <div className="flex items-center justify-between">
              <button
                onClick={() => setRotation(rotation + 90)}
                className="flex items-center gap-2 text-sm"
              >
                <RotateCw size={16} /> Rotate
              </button>

              <div className="flex gap-4">
                <button
                  onClick={() => setImageSrc(null)}
                  className="px-4 py-2 bg-gray-200 rounded-lg"
                >
                  Cancel
                </button>

                <button
                  onClick={handleSaveCroppedImage}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg"
                >
                  Save Image
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BrandingSection;