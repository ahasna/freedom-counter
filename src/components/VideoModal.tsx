// src/components/VideoModal.tsx
import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";

const VideoModal = () => {
  const [showVideo, setShowVideo] = useState(false);
  const { t } = useLanguage();

  const handleShowVideo = () => setShowVideo(true);
  const handleVideoEnded = () => setShowVideo(false);

  return (
    <div className="text-center my-5 w-11/12 max-w-xl mx-auto">
      <p className="text-base sm:text-lg">{t.question}</p>
      <button
        className="mt-3 px-4 py-2 bg-black/70 hover:bg-black/90 text-white rounded-md shadow-md"
        onClick={handleShowVideo}
      >
        {t.showVideo}
      </button>

      {showVideo && (
        <div className="mt-5">
          <video
            className="w-full max-w-xl mx-auto"
            controls
            onEnded={handleVideoEnded}
          >
            <source src="https://assets.qatananow.net/free-syria.mp4" type="video/mp4" />
            متصفحك لا يدعم تشغيل الفيديو.
          </video>
        </div>
      )}
    </div>
  );
};

export default VideoModal;
