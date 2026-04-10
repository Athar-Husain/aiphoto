import { createContext, useContext, useState } from "react";

const PhotoContext = createContext();

export const PhotoProvider = ({ children }) => {
  const [image, setImage] = useState(null);
  const [generatedUrl, setGeneratedUrl] = useState("");
  const [loading, setLoading] = useState(false);

  return (
    <PhotoContext.Provider
      value={{
        image,
        setImage,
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

export const usePhoto = () => useContext(PhotoContext);
