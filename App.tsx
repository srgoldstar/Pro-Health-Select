import React from 'react';
import Button from './components/Button';

const App: React.FC = () => {
  const ctaLink = "https://getfluxactive.cc/vslv1/#aff=srgoldstar";

  return (
    <div className="min-h-screen flex flex-col items-center py-8 px-4 sm:px-6 lg:px-8">
      <main className="flex-grow w-full max-w-2xl bg-white p-6 md:p-10 rounded-lg shadow-xl text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-blue-800 mb-8 leading-tight">
          Fluxactive Complete
        </h1>

        {/* Product Image */}
        <div className="mb-8">
          <img
            src="https://i.postimg.cc/DwdhYfB4/Untitled-design.png"
            alt="Fluxactive Complete Product Bottles"
            className="w-full h-auto rounded-lg mx-auto shadow-md max-w-sm sm:max-w-md"
          />
        </div>

        {/* "Buy Now" button after product image */}
        <div className="mb-12">
          <Button text="Buy Now" href={ctaLink} />
        </div>

        {/* Product Description */}
        <div className="text-gray-700 text-lg leading-relaxed space-y-6 mb-12 text-left">
          <p>
            Elevate your energy, confidence, and daily vitality to a new level.
            Fluxactive Complete is a premium formula created for those who refuse to sacrifice
            performance, well-being, or quality of life. An exclusive blend of natural ingredients
            developed to strengthen your inner power. Extremely limited stock.
          </p>
          <p>
            You deserve more than just “feeling okay.” Fluxactive Complete delivers a high-standard
            experience, combining potent extracts, essential nutrients, and advanced formulation
            technology for those seeking focus, balance, and full presence throughout the day.
            Join the group of individuals who decided to take control of their energy and live with intensity.
          </p>
          <p className="font-semibold text-xl text-blue-700">
            The last units are available at a special price! Secure your Fluxactive Complete before
            it’s gone and take advantage of exclusive conditions for a limited time. Your well-being
            deserves this choice.
          </p>
        </div>

        {/* Guarantee Section */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-12 shadow-inner">
          {/* Guarantee Badge Placeholder */}
          <div className="mb-6">
            <img
              src="https://i.postimg.cc/PqSjT3Gq/Gemini-Generated-Image-gzfo7pgzfo7pgzfo-removebg-preview.png"
              alt="60-Day Money Back Guarantee Badge"
              className="w-32 h-32 mx-auto mb-4"
            />
          </div>
          <p className="text-gray-800 text-lg leading-relaxed mb-6 font-medium">
            Your order is fully protected by a 60-day money back guarantee, meaning there's absolutely
            no risk on your part at all.
          </p>
          <p className="text-gray-800 text-lg leading-relaxed font-bold">
            So make your choice and click on the “Buy Now” button and start your journey towards a completely
            free life in the next 90 seconds.
          </p>
        </div>

        {/* "Get Fluxactive Complete Today" button after guarantee section */}
        <div className="mb-12">
          <Button text="Get Fluxactive Complete Today" href={ctaLink} />
        </div>

        {/* "Claim Your Exclusive Offer" button at the bottom */}
        <div className="mb-6">
          <Button text="Claim Your Exclusive Offer" href={ctaLink} />
        </div>
      </main>
    </div>
  );
};

export default App;