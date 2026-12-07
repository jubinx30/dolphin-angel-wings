import { useRef, useState } from 'react';
import StickyHeader from './components/StickyHeader';
import BottomNav from './components/BottomNav';
import ModalityDetailSheet from './components/ModalityDetailSheet';
import HomeScreen from './screens/HomeScreen';
import ReadingsScreen from './screens/ReadingsScreen';
import BookingScreen from './screens/BookingScreen';
import AboutScreen from './screens/AboutScreen';
import { getNextAvailableSlot, makeSlotKey } from './data/practiceData';

const BOOKED_SLOTS_STORAGE_KEY = 'daw_booked_slots';

function loadBookedSlots() {
  try {
    const raw = window.localStorage.getItem(BOOKED_SLOTS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const mainRef = useRef(null);
  const [activeTab, setActiveTab] = useState('home');
  const [detailModality, setDetailModality] = useState(null);
  const [bookedSlots, setBookedSlots] = useState(loadBookedSlots);
  const nextOpen = getNextAvailableSlot(bookedSlots);
  const [bookingState, setBookingState] = useState(() => {
    const initialNext = getNextAvailableSlot(loadBookedSlots());
    return {
      modalityIds: ['soul-2-soul'],
      dayId: initialNext?.day.id ?? 'tomorrow',
      slot: initialNext?.slot ?? null,
      step: 1,
      nonce: 0,
    };
  });

  const handleReserveSlot = (dayId, slotTime) => {
    const key = makeSlotKey(dayId, slotTime);
    setBookedSlots((prev) => {
      if (prev.includes(key)) return prev;
      const next = [...prev, key];
      try {
        window.localStorage.setItem(BOOKED_SLOTS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota / privacy mode errors
      }
      return next;
    });
  };

  const navigateToTab = (tab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (mainRef.current) {
      mainRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBookSession = (modalityId) => {
    setDetailModality(null);
    const currentNext = getNextAvailableSlot(bookedSlots);
    setBookingState((prev) => ({
      modalityIds: modalityId ? [modalityId] : ['soul-2-soul'],
      dayId: currentNext?.day.id ?? 'tomorrow',
      slot: currentNext?.slot ?? null,
      step: 1,
      nonce: prev.nonce + 1,
    }));
    navigateToTab('book');
  };

  const handleBookNextOpen = () => {
    const currentNext = getNextAvailableSlot(bookedSlots);
    setBookingState((prev) => ({
      modalityIds: ['soul-2-soul'],
      dayId: currentNext?.day.id ?? 'tomorrow',
      slot: currentNext?.slot ?? null,
      step: currentNext ? 3 : 1,
      nonce: prev.nonce + 1,
    }));
    navigateToTab('book');
  };

  return (
    <div className="min-h-[100dvh] sm:min-h-screen w-full bg-gradient-to-br from-[#EAE3F2] via-[#F5F1F8] to-[#E6DDF0] flex items-center justify-center sm:py-8 sm:px-4">
      <div className="fixed inset-0 sm:static sm:relative sm:inset-auto w-full sm:max-w-[400px] sm:h-[min(860px,92vh)] flex flex-col bg-light-surface sm:rounded-[36px] sm:border-[10px] sm:border-black sm:ring-1 sm:ring-neutral-800 sm:shadow-[0_24px_60px_-12px_rgba(0,0,0,0.35)] overflow-hidden">
        <StickyHeader onNavigateHome={() => navigateToTab('home')} />

        <main
          ref={mainRef}
          className="flex-1 overflow-y-auto no-scrollbar px-page-margin pt-gutter-md pb-24"
        >
          {activeTab === 'home' && (
            <HomeScreen
              nextOpen={nextOpen}
              onBookSession={handleBookSession}
              onBookNextOpen={handleBookNextOpen}
              onSeeAllReadings={() => navigateToTab('readings')}
              onSelectModality={setDetailModality}
            />
          )}

          {activeTab === 'readings' && (
            <ReadingsScreen
              onSelectModality={setDetailModality}
              onBookModality={handleBookSession}
            />
          )}

          {activeTab === 'book' && (
            <BookingScreen
              key={bookingState.nonce}
              initialModalityIds={bookingState.modalityIds}
              initialDayId={bookingState.dayId}
              initialSlot={bookingState.slot}
              initialStep={bookingState.step}
              bookedSlots={bookedSlots}
              onReserveSlot={handleReserveSlot}
              onReturnHome={() => navigateToTab('home')}
            />
          )}

          {activeTab === 'about' && (
            <AboutScreen onBookSession={() => handleBookSession()} />
          )}
        </main>

        <BottomNav activeTab={activeTab} onSelectTab={navigateToTab} />

        <ModalityDetailSheet
          modality={detailModality}
          onClose={() => setDetailModality(null)}
          onBookModality={handleBookSession}
        />
      </div>
    </div>
  );
}
