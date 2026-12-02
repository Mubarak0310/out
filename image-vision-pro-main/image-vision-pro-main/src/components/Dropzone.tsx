import { useCallback, useState } from "react";
import { Upload, Image as ImageIcon } from "lucide-react";
import { motion } from "framer-motion";

interface DropzoneProps {
  onFile: (file: File) => void;
}

export function Dropzone({ onFile }: DropzoneProps) {
  const [dragOver, setDragOver] = useState(false);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      const file = e.dataTransfer.files?.[0];
      if (file && file.type.startsWith("image/")) onFile(file);
    },
    [onFile]
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) onFile(file);
    },
    [onFile]
  );

  return (
    <motion.label
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      onDragOver={(e) => {
        e.preventDefault();
        setDragOver(true);
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
      className={`flex flex-col items-center justify-center w-full h-full min-h-[400px] cursor-pointer
        border-2 border-dashed rounded-2xl transition-all duration-300 relative overflow-hidden group
        ${dragOver 
          ? "border-primary bg-primary/10 scale-[1.02]" 
          : "border-border hover:border-primary/40 hover:bg-white/5"}
      `}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className="relative z-10 flex flex-col items-center">
        <div className={`p-6 rounded-full bg-secondary/50 mb-6 transition-transform duration-300 ${dragOver ? "scale-110" : "group-hover:scale-110"}`}>
          <Upload className="h-10 w-10 text-primary" />
        </div>
        <span className="font-mono-data text-sm font-semibold text-foreground mb-2 tracking-tight">
          {dragOver ? "DROP_IMAGE_HERE" : "AWAITING_IMAGE_INPUT"}
        </span>
        <span className="text-[11px] text-muted-foreground uppercase tracking-[0.2em] mb-8">
          Drag & drop an image or click to browse
        </span>
        
        <div className="flex items-center gap-4 px-4 py-2 bg-card/50 border border-border rounded-lg text-[10px] text-muted-foreground font-mono">
          <ImageIcon className="h-3 w-3" />
          <span>Supports JPG, PNG, WEBP</span>
        </div>
      </div>
      
      <input type="file" accept="image/*" className="hidden" onChange={handleChange} />
    </motion.label>
  );
}
