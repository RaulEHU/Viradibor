import { useState } from "react";
import { toast } from "sonner";

interface UseImageUploadReturn {
  uploadImage: (file: File, altText?: string) => Promise<string | null>;
  isUploading: boolean;
  uploadProgress: number;
}

export const useImageUpload = (): UseImageUploadReturn => {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const uploadImage = async (file: File, altText?: string): Promise<string | null> => {
    setIsUploading(true);
    setUploadProgress(0);

    try {
      // Validar el archivo antes de subir
      if (!file) {
        throw new Error("No se seleccionó ningún archivo");
      }

      // Validar el tipo de archivo
      if (!file.type.startsWith('image/')) {
        throw new Error("El archivo debe ser una imagen");
      }

      // Validar el tamaño del archivo (máximo 10MB)
      const maxSize = 10 * 1024 * 1024; // 10MB
      if (file.size > maxSize) {
        throw new Error("El archivo es demasiado grande. Máximo 10MB");
      }

      console.log("Iniciando subida de imagen:", {
        name: file.name,
        type: file.type,
        size: file.size,
        lastModified: file.lastModified
      });

      // Simular progreso de subida
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 100);

      // Crear FormData para la subida
      const formData = new FormData();
      formData.append("file", file);
      
      // Generar un alt text válido
      let finalAltText = altText;
      if (!finalAltText) {
        // Si no se proporciona alt text, crear uno basado en el nombre del archivo
        finalAltText = file.name
          .replace(/\.[^/.]+$/, "") // Remover la extensión
          .replace(/[^a-zA-Z0-9\s]/g, " ") // Reemplazar caracteres especiales con espacios
          .replace(/\s+/g, " ") // Reemplazar múltiples espacios con uno solo
          .trim(); // Remover espacios al inicio y final
        
        // Si después de la limpieza está vacío, usar un valor por defecto
        if (!finalAltText) {
          finalAltText = "Imagen del producto";
        }
      }

      formData.append("alt", finalAltText);

      console.log("Alt text que se enviará:", finalAltText);

      // Subir a la API de Payload con autenticación
      const response = await fetch("/api/media", {
        method: "POST",
        body: formData,
        credentials: 'include', // Incluir cookies de autenticación
        // No incluir Content-Type, dejar que el navegador lo establezca para FormData
      });

      clearInterval(progressInterval);
      setUploadProgress(100);

      console.log("Respuesta del servidor:", {
        status: response.status,
        statusText: response.statusText,
        ok: response.ok,
        headers: Object.fromEntries(response.headers.entries())
      });

      if (!response.ok) {
        // Intentar obtener más detalles del error
        let errorMessage = `Error al subir la imagen: ${response.status} ${response.statusText}`;
        
        try {
          const errorData = await response.text();
          console.log("Detalles del error:", errorData);
          
          // Intentar parsear como JSON si es posible
          try {
            const errorJson = JSON.parse(errorData);
            if (errorJson.errors && errorJson.errors.length > 0) {
              errorMessage = `Error al subir la imagen: ${errorJson.errors[0]?.message || errorJson.errors[0]}`;
            } else if (errorJson.message) {
              errorMessage = `Error al subir la imagen: ${errorJson.message}`;
            }
          } catch {
            // Si no es JSON, usar el texto como está
            if (errorData) {
              errorMessage = `Error al subir la imagen: ${errorData}`;
            }
          }
        } catch (parseError) {
          console.log("No se pudo obtener detalles del error:", parseError);
        }

        // Si es un error de autenticación, dar un mensaje más específico
        if (response.status === 401) {
          errorMessage = "Debes iniciar sesión para subir imágenes. Por favor, inicia sesión e intenta de nuevo.";
        } else if (response.status === 403) {
          errorMessage = "No tienes permisos para subir imágenes. Contacta al administrador.";
        }

        throw new Error(errorMessage);
      }

      const result = await response.json();
      console.log("Resultado de la subida:", result);
      
      if (result.errors) {
        throw new Error(result.errors[0]?.message || "Error al subir la imagen");
      }

      toast.success("Imagen subida correctamente");
      return result.doc?.id || result.id; // Retornar el ID de la imagen subida

    } catch (error) {
      console.error("Error completo al subir la imagen:", error);
      toast.error("Error al subir la imagen", {
        description: error instanceof Error ? error.message : "Inténtalo de nuevo",
      });
      return null;
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  return {
    uploadImage,
    isUploading,
    uploadProgress,
  };
};
