import { usePhoto } from "../context/PhotoContext";
import { useNavigate } from "react-router-dom";

export default function Result() {
  const { generatedUrl } = usePhoto();
  const navigate = useNavigate();

  // IMPROVED: Direct Blob Download Logic
  const download = async () => {
    if (!generatedUrl) return;

    try {
      // 1. Fetch the image as a blob to bypass CORS/New Tab issues
      const response = await fetch(generatedUrl);
      const blob = await response.blob();

      // 2. Create a local object URL
      const url = window.URL.createObjectURL(blob);

      // 3. Trigger download
      const link = document.createElement("a");
      link.href = url;
      link.download = `AI_Masterpiece_${Date.now()}.jpg`;
      document.body.appendChild(link);
      link.click();

      // 4. Cleanup memory
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download failed, opening in new tab:", error);
      // Fallback: Open in new tab if fetch fails
      window.open(generatedUrl, "_blank");
    }
  };

  const print = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-neutral-950 flex flex-col items-center justify-center p-4 md:p-8 font-['Inter']">
      {/* 1. The Masterpiece Gallery View */}
      <div className="relative group max-w-2xl w-full flex flex-col items-center print:m-0 print:p-0">
        {/* Fine Art Frame Effect */}
        <div className="relative p-1 bg-gradient-to-b from-white/20 to-transparent rounded-[2rem] shadow-[0_0_80px_rgba(0,0,0,0.6)] print:shadow-none print:rounded-none">
          <div className="relative bg-neutral-900 rounded-[1.8rem] overflow-hidden border border-white/5 print:border-none print:rounded-none">
            {/* The Image - 5x7 Aspect Ratio optimized */}
            <img
              src={generatedUrl}
              className="w-full h-auto max-h-[75vh] object-contain print:max-h-screen print:w-full"
              alt="AI Portrait"
            />

            {/* Subtle Overlay for Screen View */}
            <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_100px_rgba(0,0,0,0.3)] print:hidden" />
          </div>
        </div>

        {/* 2. Brand Identity Footer */}
        <div className="mt-8 text-center print:hidden">
          <h2 className="text-white text-2xl font-black uppercase tracking-tighter italic">
            Classic Collection
          </h2>
          <p className="text-neutral-500 text-[10px] font-bold tracking-[0.4em] uppercase mt-1">
            Studio Verified • AI Generated Art
          </p>
        </div>

        {/* 3. Luxury Action Controls (Hidden when printing) */}
        <div className="mt-12 flex flex-wrap justify-center gap-4 print:hidden">
          <button
            onClick={print}
            className="group flex items-center gap-3 px-8 py-4 bg-white text-black rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-purple-500 hover:text-white transition-all duration-300 shadow-xl"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
              />
            </svg>
            Print Masterpiece
          </button>

          <button
            onClick={download}
            className="flex items-center gap-3 px-8 py-4 bg-neutral-900 text-white rounded-2xl font-bold uppercase text-xs tracking-widest border border-white/10 hover:bg-neutral-800 transition-all shadow-xl"
          >
            {/* Added a download icon for better UX */}
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
              />
            </svg>
            Download
          </button>

          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-3 px-8 py-4 bg-neutral-900 text-neutral-400 rounded-2xl font-bold uppercase text-xs tracking-widest border border-white/10 hover:text-white transition-all shadow-xl"
          >
            New Session
          </button>
        </div>
      </div>

      {/* 4. Global Print Styles */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @media print {
          body { background: white !important; margin: 0; padding: 0; }
          .print\\:hidden { display: none !important; }
          @page { size: 5in 7in; margin: 0; }
          img { width: 100%; height: 100%; object-fit: contain; }
        }
      `,
        }}
      />
    </div>
  );
}
