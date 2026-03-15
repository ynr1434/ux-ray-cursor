"use client";

import { useCallback, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const ACCEPT = "image/png,image/jpeg,image/webp";
const MAX_SIZE_MB = 10;

export interface UploadDropzoneProps {
  value: string | null;
  onChange: (dataUrl: string | null) => void;
  onFile?: (file: File) => void;
  /** Ref for the hidden file input so parent can trigger click (e.g. primary button). */
  inputRef?: React.RefObject<HTMLInputElement>;
  className?: string;
  disabled?: boolean;
}

export function UploadDropzone({
  value,
  onChange,
  onFile,
  inputRef: inputRefProp,
  className,
  disabled,
}: UploadDropzoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const internalRef = useRef<HTMLInputElement>(null);
  const inputRef = inputRefProp ?? internalRef;

  const processFile = useCallback(
    (file: File) => {
      setError(null);
      if (!file.type.startsWith("image/")) {
        setError("Пожалуйста, выберите изображение (PNG, JPEG или WebP).");
        return;
      }
      if (file.size > MAX_SIZE_MB * 1024 * 1024) {
        setError(`Размер файла не должен превышать ${MAX_SIZE_MB} МБ.`);
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = reader.result as string;
        onChange(dataUrl);
        onFile?.(file);
      };
      reader.readAsDataURL(file);
    },
    [onChange, onFile]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      if (disabled) return;
      const file = e.dataTransfer.files[0];
      if (file) processFile(file);
    },
    [disabled, processFile]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) processFile(file);
      e.target.value = "";
    },
    [processFile]
  );

  const handleClick = () => {
    if (disabled) return;
    inputRef.current?.click();
  };

  const clearPreview = () => {
    onChange(null);
    setError(null);
    inputRef.current?.value && (inputRef.current.value = "");
  };

  return (
    <div className={cn("space-y-2", className)}>
      <input
        ref={inputRef}
        type="file"
        accept={ACCEPT}
        onChange={handleChange}
        className="hidden"
        aria-label="Выбрать изображение"
      />
      {value ? (
        <div className="relative rounded-2xl border border-border bg-muted/30 overflow-hidden shadow-soft">
          {/* data URL preview; next/image doesn't support data URLs well */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={value}
            alt="Предпросмотр загруженного интерфейса"
            className="w-full max-h-[340px] object-contain object-center"
          />
          <button
            type="button"
            onClick={clearPreview}
            className="absolute top-4 right-4 rounded-lg bg-foreground/80 text-primary-foreground px-3 py-1.5 text-sm font-medium hover:bg-foreground transition-colors backdrop-blur-sm"
          >
            Удалить
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={handleClick}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          disabled={disabled}
          className={cn(
            "w-full rounded-2xl border border-dashed border-border bg-muted/30 py-14 px-6 sm:py-16 transition-all duration-200 text-center",
            isDragging && "border-primary bg-primary/[0.06] border-2",
            !disabled && "hover:border-foreground/25 hover:bg-muted/50 cursor-pointer",
            disabled && "opacity-60 cursor-not-allowed",
            className
          )}
        >
          <span
            className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-muted border border-border text-muted-foreground mb-4"
            aria-hidden
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
              />
            </svg>
          </span>
          <p className="text-foreground font-medium">
            Перетащите скриншот сюда или{" "}
            <span className="text-primary font-semibold">выберите файл</span>
          </p>
          <p className="text-sm text-muted-foreground mt-1.5">
            PNG, JPEG или WebP · до {MAX_SIZE_MB} МБ
          </p>
        </button>
      )}
      {error && (
        <p className="text-sm text-destructive font-medium" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
