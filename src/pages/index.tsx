// src/pages/index.tsx
import Head from "next/head";
import Timer from "../components/Timer";
import LanguageSelector from "../components/LanguageSelector";
import VideoModal from "../components/VideoModal";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Head>
        <title>💚 Syria Freedom Counter 💚</title>
        <link
          rel="icon"
          type="image/x-icon"
          href="https://assets.qatananow.net/favicon.ico"
        />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://freesyriacounter.org/" />
        <meta
          property="og:title"
          content="💚 Syria Freedom Counter - عداد حرية سوريا 💚"
        />
        <meta
          property="og:description"
          content="🙏 الحمد لله الذي أحيانا لنشهد نصف قرن من الظلم والطغيان يولّي إلى غير رجعة"
        />
        <meta
          property="og:image"
          content="https://assets.qatananow.net/preview.png"
        />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://freesyriacounter.org/" />
        <meta
          property="twitter:title"
          content="💚 Syria Freedom Counter - عداد حرية سوريا 💚"
        />
        <meta
          property="twitter:description"
          content="🙏 الحمد لله الذي أحيانا لنشهد نصف قرن من الظلم والطغيان يولّي إلى غير رجعة"
        />
        <meta
          property="twitter:image"
          content="https://assets.qatananow.net/preview.png"
        />
      </Head>

      {/*
        PARENT WRAPPER:
        - "relative min-h-screen": full viewport height, so footer can be at bottom.
        - background image inline style
      */}
      <div
        className="relative min-h-screen w-full bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://assets.qatananow.net/background.jpg')" }}
      >
        {/*
          BLUR OVERLAY:
          - absolute inset-0 covers entire background
          - bg-black/40 => 40% black overlay
          - backdrop-blur-md => blur effect
        */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-md" />

        {/*
          CONTENT CONTAINER:
          - "flex flex-col min-h-screen text-white" => columns, full height, white text
          - "relative z-10": on top of the overlay
        */}
        <div className="relative z-10 flex flex-col min-h-screen text-white">
          {/*
            MAIN AREA:
            - "flex-grow flex flex-col items-center justify-center": center content
          */}
          <div className="flex-grow flex flex-col items-center justify-center">
            {/*
              Put Timer + other components in a single container
              so they're centered. We'll let Timer handle its own width.
            */}
            <div className="w-full px-4">
              <Timer />
              <LanguageSelector />
              <VideoModal />
            </div>
          </div>

          {/* FOOTER at bottom */}
          <Footer />
        </div>
      </div>

      {/* If you want Vercel analytics */}
      <script>
        {`
          window.va = window.va || function () {
            (window.vaq = window.vaq || []).push(arguments);
          };
        `}
      </script>
      <script defer src="/_vercel/insights/script.js" />
    </>
  );
}
