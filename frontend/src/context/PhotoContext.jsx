// src/context/PhotoContext.jsx
import { createContext, useContext, useState, useEffect } from "react";

const PhotoContext = createContext();

export const PhotoProvider = ({ children }) => {
  const [image, setImageState] = useState(null);
  const [generatedUrl, setGeneratedUrl] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔥 Safe setter (cleans old object URLs)
  const setImage = (newImage) => {
    setImageState((prev) => {
      // Cleanup old URL to prevent memory leaks
      if (prev?.url) {
        URL.revokeObjectURL(prev.url);
      }
      return newImage;
    });
  };

  // 🔥 Cleanup on unmount
  useEffect(() => {
    return () => {
      if (image?.url) {
        URL.revokeObjectURL(image.url);
      }
    };
  }, [image]);

  return (
    <PhotoContext.Provider
      value={{
        image, // { blob, url }
        setImage, // safe setter
        generatedUrl,
        setGeneratedUrl,
        loading,
        setLoading,
      }}
    >
      {children}
    </PhotoContext.Provider>
  );
};

export const usePhoto = () => {
  const context = useContext(PhotoContext);

  if (!context) {
    throw new Error("usePhoto must be used within a PhotoProvider");
  }

  return context;
};
