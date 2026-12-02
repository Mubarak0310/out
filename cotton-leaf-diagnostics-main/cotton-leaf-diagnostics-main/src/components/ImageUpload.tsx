import { useState, useCallback } from "react";
import { Upload, X, Loader2 } from "lucide-react";

interface ImageUploadProps {
  onImageSelected: (base64: string, file: File) => void;
  isAnalyzing: boolean;
  preview: string | null;
  onClear: () => void;
}

const ImageUpload = ({ onImageSelected, isAnalyzing, preview, onClear }: ImageUploadProps) => {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith("image/")) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        const base64 = e.target?.result as string;
        onImageSelected(base64, file);
      };
      reader.readAsDataURL(file);
    },
    [onImageSelected]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  return (
    <div className="w-full">
      {preview ? (
        <div className="relative rounded-xl overflow-hidden border-2 border-primary/20 shadow-lg">
          <img src={preview} alt="Uploaded leaf" className="w-full h-72 object-cover" />
          {!isAnalyzing && (
            <button
              onClick={onClear}
              className="absolute top-3 right-3 p-1.5 rounded-full bg-foreground/70 text-background hover:bg-foreground/90 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          {isAnalyzing && (
            <div className="absolute inset-0 bg-foreground/30 backdrop-blur-sm flex items-center justify-center">
              <div className="flex flex-col items-center gap-3">
                <Loader2 className="w-10 h-10 text-background animate-spin" />
                <span className="text-background font-body font-semibold text-sm">Analyzing leaf...</span>
              </div>
            </div>
          )}
        </div>
      ) : (
        <label
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragOver(true);
          }}
          onDragLeave={() => setIsDragOver(false)}
          onDrop={handleDrop}
          className={`flex flex-col items-center justify-center w-full h-72 rounded-xl border-2 border-dashed cursor-pointer transition-all duration-300 ${
            isDragOver
              ? "border-primary bg-primary/10 scale-[1.02]"
              : "border-muted-foreground/30 hover:border-primary/50 hover:bg-muted/50"
          }`}
        >
          <Upload className="w-12 h-12 text-muted-foreground mb-4" />
          <p className="font-body font-semibold text-foreground mb-1">
            Drop your cotton leaf image here
          </p>
          <p className="text-sm text-muted-foreground">or click to browse</p>
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFile(file);
            }}
          />
        </label>
      )}
    </div>
  );
};

export default ImageUpload;
