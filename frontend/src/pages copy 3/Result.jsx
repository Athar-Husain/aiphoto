import { usePhoto } from "../context/PhotoContext";
export default function Result() {
  const { generatedUrl } = usePhoto();

  const download = () => {
    const link = document.createElement("a");
    link.href = generatedUrl;
    link.download = "photobooth.jpg";
    link.click();
  };

  const print = () => {
    window.print();
  };

  return (
    <div className="h-screen flex flex-col items-center justify-center">
      <img src={generatedUrl} className="h-[85%] rounded-xl shadow-xl" />

      <div className="flex gap-5 mt-5">
        <button onClick={download} className="px-6 py-3 bg-blue-600">
          Download
        </button>

        <button onClick={print} className="px-6 py-3 bg-green-600">
          Print
        </button>

        <button
          onClick={() => (window.location.href = "/")}
          className="px-6 py-3 bg-purple-600"
        >
          Home
        </button>
      </div>
    </div>
  );
}
