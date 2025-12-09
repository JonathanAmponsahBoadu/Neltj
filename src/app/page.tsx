"use client";
import { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { ImageSlider } from "./components/ImageSlider";
import { JoinRequestForm } from "./components/JoinRequestForm";
import { SignInForm } from "./components/SignInForm";

const images = [
  "/images/image1.jpg",
  "/images/image2.jpg",
  "/images/image3.jpg",
];

export default function LandingPage() {
  useEffect(() => {
    fetch("/api/setup/admin")
      .then((res) => res.json())
      .then((data) => console.log(data))
      .catch((err) => console.error(err));
  }, []);

  const [showRequestForm, setShowRequestForm] = useState(false);
  const [showSignInForm, setShowSignInForm] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(
      () => setCurrentImage((prev) => (prev + 1) % images.length),
      3000
    );
    return () => clearInterval(interval);
  }, []);

  const closeForms = () => {
    setShowRequestForm(false);
    setShowSignInForm(false);
  };

  return (
    <div className="min-h-screen w-full flex flex-col bg-linear-to-b from-teal-50 to-white relative">
      <Header
        onRequestClick={() => {
          setShowRequestForm(true);
          setShowSignInForm(false);
        }}
        onSignInClick={() => {
          setShowSignInForm(true);
          setShowRequestForm(false);
        }}
      />
      <ImageSlider images={images} currentImage={currentImage} />

      {/* About Section */}
      <section className="px-6 py-32 text-center max-w-3xl mx-auto">
        <p className="text-teal-700 text-lg md:text-xl">
          This platform handles announcements and activities for the New Lgon
          Twi Congregation. Manage things like announcements, symposium
          reminders, field ministry tracking, community events, member
          check-ins, and volunteer coordination seamlessly. Stay connected,
          informed, and engaged with everything happening in the congregation.
        </p>
      </section>

      {/* Forms Overlay */}
      {(showRequestForm || showSignInForm) && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
          onClick={closeForms}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md relative"
          >
            <button
              onClick={closeForms}
              className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center rounded-full bg-red-500 text-white hover:bg-red-600 transition-colors"
            >
              &times; {/* or use ✕ */}
            </button>
            {showRequestForm && <JoinRequestForm closeForms={closeForms} />}
            {showSignInForm && <SignInForm closeForms={closeForms} />}
          </div>
        </div>
      )}
    </div>
  );
}
