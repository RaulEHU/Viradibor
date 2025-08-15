"use client";

import React, { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, X, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ImageUploadDragDropProps {
  onImageUpload: (file: File) => void;
  onImageRemove: () => void;
  currentImage?: string;
  className?: string;
}

export const ImageUploadDragDrop: React.FC<ImageUploadDragDropProps> = ({
  onImageUpload,
  onImageRemove,
  currentImage,
  className,
}) => {
  const [preview, setPreview] = useState<string | null>(currentImage || null);
  const [isUploading, setIsUploading] = useState(false);

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      if (acceptedFiles.length === 0) return;

      const file = acceptedFiles[0];

      if (!file) return;
      
      // Validar tipo de archivo
      if (!file.type.startsWith("image/")) {
        alert("Por favor, sube solo archivos de imagen.");
        return;
      }

      // Validar tamaño (máximo 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert("La imagen debe ser menor a 5MB.");
        return;
      }

      setIsUploading(true);
      
      try {
        // Crear preview
        const reader = new FileReader();
        reader.onload = () => {
          setPreview(reader.result as string);
        };
        reader.readAsDataURL(file);

        // Llamar a la función de callback
        onImageUpload(file);
      } catch (error) {
        console.error("Error al procesar la imagen:", error);
        alert("Error al procesar la imagen. Inténtalo de nuevo.");
      } finally {
        setIsUploading(false);
      }
    },
    [onImageUpload]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".jpeg", ".jpg", ".png", ".gif", ".webp"],
    },
    maxFiles: 1,
    disabled: isUploading,
  });

  const handleRemoveImage = () => {
    setPreview(null);
    onImageRemove();
  };

  return (
    <div className={cn("w-full", className)}>
      {!preview ? (
        <div
          {...getRootProps()}
          className={cn(
            "border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors",
            isDragActive
              ? "border-blue-500 bg-blue-50"
              : "border-gray-300 hover:border-gray-400",
            isUploading && "opacity-50 cursor-not-allowed"
          )}
        >
          <input {...getInputProps()} />
          
          <div className="flex flex-col items-center space-y-4">
            <div className="p-3 rounded-full bg-gray-100">
              {isUploading ? (
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
              ) : (
                <Upload className="h-6 w-6 text-gray-600" />
              )}
            </div>
            
            <div className="space-y-2">
              <p className="text-lg font-medium text-gray-900">
                {isUploading 
                  ? "Subiendo imagen..." 
                  : isDragActive 
                    ? "Suelta la imagen aquí" 
                    : "Arrastra y suelta una imagen aquí"
                }
              </p>
              <p className="text-sm text-gray-500">
                O haz clic para seleccionar un archivo
              </p>
              <p className="text-xs text-gray-400">
                PNG, JPG, GIF hasta 5MB
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="relative group">
          <div className="relative rounded-lg overflow-hidden border border-gray-200">
            <img
              src={preview}
              alt="Preview de la imagen"
              className="w-full h-48 object-cover"
            />
            
            {/* Overlay con botón de eliminar */}
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-200 flex items-center justify-center">
              <Button
                type="button"
                variant="destructive"
                size="sm"
                onClick={handleRemoveImage}
                className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              >
                <X className="h-4 w-4 mr-2" />
                Eliminar
              </Button>
            </div>
          </div>
          
          {/* Botón para cambiar imagen */}
          <div className="mt-2 text-center">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setPreview(null)}
              className="text-sm"
            >
              <ImageIcon className="h-4 w-4 mr-2" />
              Cambiar imagen
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
