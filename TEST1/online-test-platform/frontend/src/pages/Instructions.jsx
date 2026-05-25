import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Instructions() {

  const navigate = useNavigate();

  const [testSettings, setTestSettings] =
    useState({
      totalQuestions:
        localStorage.getItem("questionLimit") ||
        localStorage.getItem("numberOfQuestions") ||
        10,
      duration:
        localStorage.getItem("testDuration") ||
        5
    });

  // GET ADMIN SETTINGS

  useEffect(() => {

    const loadSettings = async () => {

      try {

        const response =
          await axios.get(
            "http://127.0.0.1:5000/test-settings"
          );

        const totalQuestions =
          response.data.questionLimit ||
          localStorage.getItem("questionLimit") ||
          localStorage.getItem("numberOfQuestions") ||
          10;

        const duration =
          response.data.durationMinutes ||
          localStorage.getItem("testDuration") ||
          5;

        setTestSettings({
          totalQuestions,
          duration
        });

        localStorage.setItem(
          "questionLimit",
          totalQuestions
        );

        localStorage.setItem(
          "numberOfQuestions",
          totalQuestions
        );

        localStorage.setItem(
          "testDuration",
          duration
        );

      } catch (error) {

        console.log(error);

      }

    };

    loadSettings();

  }, []);

  // =========================
  // START TEST
  // =========================

  const startTest = async () => {

    try {

      // =========================
      // SCREEN SHARE
      // =========================

      const screenStream =
        await navigator.mediaDevices.getDisplayMedia({

          video: {

            displaySurface:
              "monitor"

          },

          audio: false

        });

      const track =
        screenStream
          .getVideoTracks()[0];

      const settings =
        track.getSettings();

      // =========================
      // ONLY ENTIRE SCREEN
      // =========================

      if (
        settings.displaySurface !==
        "monitor"
      ) {

        alert(
          "Please Select Entire Screen Only"
        );

        screenStream
          .getTracks()
          .forEach((track) =>
            track.stop()
          );

        return;

      }

      // SAVE SCREEN STREAM

      window.screenStream =
        screenStream;

      // =========================
      // FULLSCREEN
      // =========================

      const elem =
        document.documentElement;

      if (
        elem.requestFullscreen
      ) {

        await elem.requestFullscreen();

      }

      // =========================
      // OPEN TEST PAGE
      // =========================

      navigate("/test");

    } catch (error) {

      console.log(error);

      alert(
        "Entire Screen Share Required To Start Test"
      );

    }

  };

  return (

    <div className="relative min-h-screen app-surface flex items-center justify-center p-6">

      <img
        src="/company-logo.png"
        alt="Company logo"
        className="absolute right-6 top-6 h-40 w-auto object-contain drop-shadow-sm sm:right-10 sm:top-10 sm:h-52 logo-float"
      />

      <div className="glass-card fade-up rounded-3xl overflow-hidden w-full max-w-5xl grid grid-cols-2">

        {/* LEFT */}

        <div className="bg-blue-50/70 p-10 flex flex-col justify-center">

          <h1 className="text-6xl font-bold text-blue-900 leading-tight mb-8">

            Online Written Test

          </h1>

          <p className="text-gray-700 text-xl mb-10">

            This test evaluates your technical and aptitude skills.

          </p>

          {/* TOTAL QUESTIONS */}

          <div className="soft-card interactive-lift rounded-2xl p-6 mb-5">

            <h2 className="text-xl font-bold">

              Total Questions

            </h2>

            <p className="text-5xl font-bold mt-3">

              {testSettings.totalQuestions}

            </p>

          </div>

          {/* DURATION */}

          <div className="soft-card interactive-lift rounded-2xl p-6">

            <h2 className="text-xl font-bold">

              Duration

            </h2>

            <p className="text-5xl font-bold mt-3">

              {testSettings.duration} mins

            </p>

          </div>

        </div>

        {/* RIGHT */}

        <div className="p-10">

          <div className="mb-6 flex justify-end">

            <button
              onClick={() => navigate("/")}
              className="rounded-xl border border-blue-200 px-5 py-3 font-bold text-blue-700 shadow-sm transition hover:bg-blue-50 interactive-lift"
            >

              Back to Login

            </button>

          </div>

          <h1 className="text-5xl font-bold text-blue-900 mb-8">

            Test Instructions

          </h1>

          <div className="space-y-6">

            <div className="soft-card interactive-lift rounded-2xl p-5">

              <h2 className="font-bold text-red-500 text-xl">

                No Tab Switching

              </h2>

              <p className="text-gray-600 mt-2">

                Do not switch tabs during the test.

              </p>

            </div>

            <div className="soft-card interactive-lift rounded-2xl p-5">

              <h2 className="font-bold text-orange-500 text-xl">

                Timer Auto Submit

              </h2>

              <p className="text-gray-600 mt-2">

                Test will auto-submit after time ends.

              </p>

            </div>

            <div className="soft-card interactive-lift rounded-2xl p-5">

              <h2 className="font-bold text-blue-500 text-xl">

                One Answer Per Question

              </h2>

              <p className="text-gray-600 mt-2">

                Only one correct option allowed.

              </p>

            </div>

            <div className="soft-card interactive-lift rounded-2xl p-5 bg-yellow-50/80">

              <h2 className="font-bold text-yellow-700 text-xl">

                Entire Screen Sharing Required

              </h2>

              <p className="text-gray-700 mt-2">

                Please select Entire Screen while starting the test.

              </p>

            </div>

          </div>

          {/* BUTTON */}

          <button
            onClick={startTest}
            className="mt-10 w-full primary-action interactive-lift text-white py-5 rounded-2xl text-xl font-bold"
          >

            I Agree & Start Test

          </button>

        </div>

      </div>

    </div>

  )

}

export default Instructions;
