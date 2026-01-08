import React from 'react';
import { LanguageProvider } from '@/contexts/LanguageContext';
import StickyHeader from '@/components/wedding/StickyHeader';
import HeroSection from '@/components/wedding/HeroSection';
import CoupleSection from '@/components/wedding/CoupleSection';
import EventsTimeline from '@/components/wedding/EventsTimeline';
import VenueSection from '@/components/wedding/VenueSection';
import FamilySection from '@/components/wedding/FamilySection';
import TahukoSection from '@/components/wedding/TahukoSection';
import Footer from '@/components/wedding/Footer';
import { Helmet } from 'react-helmet-async';

const WeddingPage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Siddharth Weds Amisha | January 29, 2026</title>
        <meta
          name="description"
          content="You are cordially invited to the wedding ceremony of Siddharth and Amisha on January 29, 2026 at Dhammakwadi, Dholka."
        />
        <meta property="og:title" content="Siddharth Weds Amisha | Wedding Invitation" />
        <meta
          property="og:description"
          content="Join us in celebrating the union of Siddharth and Amisha. January 29, 2026."
        />
        <meta property="og:type" content="website" />
      </Helmet>

      <LanguageProvider>
        <div className="min-h-screen bg-background">
          <StickyHeader />
          <main>
            <div id="home">
              <HeroSection />
            </div>
            <CoupleSection />
            <EventsTimeline />
            <VenueSection />
            <FamilySection />
            <TahukoSection />
          </main>
          <Footer />
        </div>
      </LanguageProvider>
    </>
  );
};

export default WeddingPage;
