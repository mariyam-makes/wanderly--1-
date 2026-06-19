import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, Award, X, Calendar, ArrowRight } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Views
import HomeView from './views/HomeView';
import DestinationsView from './views/DestinationsView';
import DestinationDetailsView from './views/DestinationDetailsView';
import HotelsView from './views/HotelsView';
import HotelDetailsView from './views/HotelDetailsView';
import AITripPlannerView from './views/AITripPlannerView';
import CostCalculatorView from './views/CostCalculatorView';
import WishlistView from './views/WishlistView';
import DashboardView from './views/DashboardView';
import AboutView from './views/AboutView';
import ContactView from './views/ContactView';

// Firebase integrations
import { 
  onAuthStateChanged, 
  signInWithPopup, 
  signOut,
  User as FirebaseUser
} from 'firebase/auth';
import { 
  doc, 
  collection, 
  onSnapshot, 
  setDoc, 
  serverTimestamp, 
  getDoc,
  deleteDoc
} from 'firebase/firestore';
import { auth, db, googleProvider, handleFirestoreError, OperationType, testConnection } from './lib/firebase';

export default function App() {
  const [view, setView] = useState<string>('home');
  const [targetDetailsId, setTargetDetailsId] = useState<string>('');
  
  // Real-time Authentication details
  const [user, setUser] = useState<FirebaseUser | null>(null);

  // Core application states
  const [wishlist, setWishlist] = useState<string[]>(['dest-1', 'dest-4']);
  const [bookingHistory, setBookingHistory] = useState<any[]>([
    {
      id: 'default-1',
      type: 'Hotel',
      name: 'Aman Tokyo – Premier Suite Room',
      date: '2026-04-12 to 2026-04-17',
      amount: 4200,
      status: 'Confirmed'
    },
    {
      id: 'default-2',
      type: 'Trip',
      name: 'Bespoke Santorini Sunset Cruise',
      date: '2026-12-05 to 2026-12-10',
      amount: 4500,
      status: 'Confirmed'
    }
  ]);

  const [userProfile, setUserProfile] = useState({
    name: 'Lord Hamilton',
    email: 'hamilton@cliveden.uk',
    tier: 'Platinum Centurion Elite',
    points: 12450
  });

  // Verify Firebase connectivity on component mount
  useEffect(() => {
    testConnection();
  }, []);

  // Firebase Auth and real-time syncing listener
  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        const uid = currentUser.uid;

        // 1. Core Profile Sync
        const userDocRef = doc(db, 'users', uid);
        try {
          const userDocSnap = await getDoc(userDocRef);
          if (!userDocSnap.exists()) {
            // First time registration: instantiate high-fidelity profile
            await setDoc(userDocRef, {
              name: currentUser.displayName || 'Grand Traveler',
              email: currentUser.email || 'traveler@wanderly.ai',
              tier: 'Platinum Centurion Elite',
              points: 12450,
              createdAt: serverTimestamp()
            });
          }
        } catch (err) {
          handleFirestoreError(err, OperationType.GET, `users/${uid}`);
        }

        // Setup live sync subscriptions
        const unsubProfile = onSnapshot(userDocRef, (snap) => {
          if (snap.exists()) {
            const data = snap.data();
            setUserProfile({
              name: data.name || currentUser.displayName || 'Grand Traveler',
              email: data.email || currentUser.email || 'traveler@wanderly.ai',
              tier: data.tier || 'Platinum Centurion Elite',
              points: typeof data.points === 'number' ? data.points : 12450
            });
          }
        }, (err) => {
          handleFirestoreError(err, OperationType.GET, `users/${uid}`);
        });

        // 2. Booking Collection Sync
        const unsubBookings = onSnapshot(collection(db, 'users', uid, 'bookings'), (snap) => {
          const fetchedBookings: any[] = [];
          snap.forEach((docRef) => {
            const data = docRef.data();
            fetchedBookings.push({
              id: docRef.id,
              type: data.type || 'Hotel',
              name: data.name || 'Experience',
              date: data.date || '',
              amount: data.amount || 0,
              status: data.status || 'Confirmed'
            });
          });
          if (fetchedBookings.length > 0) {
            setBookingHistory(fetchedBookings);
          } else {
            setBookingHistory([]);
          }
        }, (err) => {
          handleFirestoreError(err, OperationType.GET, `users/${uid}/bookings`);
        });

        // 3. Wishlist Sync
        const unsubWishlist = onSnapshot(collection(db, 'users', uid, 'wishlist'), (snap) => {
          const wishlistIds: string[] = [];
          snap.forEach((docRef) => {
            wishlistIds.push(docRef.data().destinationId);
          });
          setWishlist(wishlistIds);
        }, (err) => {
          handleFirestoreError(err, OperationType.GET, `users/${uid}/wishlist`);
        });

        // Cleanup subscriptions on logout/unmount
        return () => {
          unsubProfile();
          unsubBookings();
          unsubWishlist();
        };

      } else {
        // Logged out / guest fallback
        setUser(null);
        // Default placeholders
        setUserProfile({
          name: 'Lord Hamilton',
          email: 'hamilton@cliveden.uk',
          tier: 'Platinum Centurion Elite',
          points: 12450
        });
        setWishlist(['dest-1', 'dest-4']);
        setBookingHistory([
          {
            id: 'default-1',
            type: 'Hotel',
            name: 'Aman Tokyo – Premier Suite Room',
            date: '2026-04-12 to 2026-04-17',
            amount: 4200,
            status: 'Confirmed'
          },
          {
            id: 'default-2',
            type: 'Trip',
            name: 'Bespoke Santorini Sunset Cruise',
            date: '2026-12-05 to 2026-12-10',
            amount: 4500,
            status: 'Confirmed'
          }
        ]);
      }
    });

    return () => unsubscribeAuth();
  }, []);

  const handleSignIn = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      console.error('Firebase Auth sign-in popup error:', err);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error('Firebase Auth sign-out error:', err);
    }
  };

  // Handle routing navigation
  const handleNavigate = (newView: string, targetId?: string) => {
    setView(newView);
    if (targetId) {
      setTargetDetailsId(targetId);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Toggle wishlist saved items
  const toggleWishlist = async (id: string) => {
    if (auth.currentUser) {
      const uid = auth.currentUser.uid;
      const wishlistPath = `users/${uid}/wishlist/${id}`;
      try {
        if (wishlist.includes(id)) {
          await deleteDoc(doc(db, 'users', uid, 'wishlist', id));
        } else {
          await setDoc(doc(db, 'users', uid, 'wishlist', id), {
            destinationId: id,
            savedAt: serverTimestamp()
          });
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, wishlistPath);
      }
    } else {
      // Guest state fallback
      if (wishlist.includes(id)) {
        setWishlist(wishlist.filter((item) => item !== id));
      } else {
        setWishlist([...wishlist, id]);
      }
    }
  };

  const [activeBookingSuccess, setActiveBookingSuccess] = useState<any | null>(null);

  // Handle appending bookings
  const handleAddNewBooking = async (newBooking: any) => {
    const defaultDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + ' - ' + new Date(Date.now() + 35 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const bookingId = newBooking.id || 'book-' + Math.random().toString(36).substring(2, 9);
    
    const bookingWithStatus = {
      id: bookingId,
      type: newBooking.type || 'Hotel',
      name: newBooking.name,
      date: newBooking.date || defaultDate,
      amount: Math.round(newBooking.amount),
      status: 'Confirmed'
    };

    if (auth.currentUser) {
      const uid = auth.currentUser.uid;
      const bookingPath = `users/${uid}/bookings/${bookingId}`;
      try {
        // 1. Deploy booking to Firestore database
        await setDoc(doc(db, 'users', uid, 'bookings', bookingId), {
          ...bookingWithStatus,
          createdAt: serverTimestamp()
        });

        // 2. Increment points & match new Loyalty tier
        const updatedPoints = userProfile.points + Math.round(newBooking.amount * 0.15);
        let updatedTier = userProfile.tier;
        if (updatedPoints > 20000) updatedTier = 'Royal Sovereign Sovereign';
        else if (updatedPoints > 15000) updatedTier = 'Gold Centurion Elite';

        await setDoc(doc(db, 'users', uid), {
          points: updatedPoints,
          tier: updatedTier,
          updatedAt: serverTimestamp()
        }, { merge: true });

      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, bookingPath);
      }
    } else {
      // Guest local state
      setBookingHistory((prev) => [bookingWithStatus, ...prev]);
      setUserProfile((prev) => ({
        ...prev,
        points: prev.points + Math.round(newBooking.amount * 0.15)
      }));
    }

    setActiveBookingSuccess(bookingWithStatus);
  };

  const handleUpdateProfile = async (newProfile: any) => {
    if (auth.currentUser) {
      const uid = auth.currentUser.uid;
      const profilePath = `users/${uid}`;
      try {
        await setDoc(doc(db, 'users', uid), {
          name: newProfile.name,
          email: newProfile.email,
          tier: newProfile.tier,
          updatedAt: serverTimestamp()
        }, { merge: true });
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, profilePath);
      }
    } else {
      setUserProfile(newProfile);
    }
  };

  // Render correct subview matching active route
  const renderActiveView = () => {
    switch (view) {
      case 'home':
        return (
          <HomeView 
            onNavigate={handleNavigate} 
            onBookTrip={handleAddNewBooking}
            wishlist={wishlist}
            toggleWishlist={toggleWishlist}
          />
        );
      case 'destinations':
        return (
          <DestinationsView 
            onNavigate={handleNavigate}
            wishlist={wishlist}
            toggleWishlist={toggleWishlist}
          />
        );
      case 'destination-details':
        return (
          <DestinationDetailsView 
            destinationId={targetDetailsId || 'dest-1'}
            onNavigate={handleNavigate}
            wishlist={wishlist}
            toggleWishlist={toggleWishlist}
            onBookTrip={handleAddNewBooking}
          />
        );
      case 'hotels':
        return (
          <HotelsView 
            onNavigate={handleNavigate}
            onBookHotel={handleAddNewBooking}
          />
        );
      case 'hotel-details':
        return (
          <HotelDetailsView 
            hotelId={targetDetailsId || 'hotel-1'}
            onNavigate={handleNavigate}
            onBookHotel={handleAddNewBooking}
          />
        );
      case 'ai-planner':
        return (
          <AITripPlannerView 
            onAddPlannedTrip={handleAddNewBooking}
            onNavigate={handleNavigate}
          />
        );
      case 'cost-calculator':
        return (
          <CostCalculatorView />
        );
      case 'wishlist':
        return (
          <WishlistView 
            wishlist={wishlist}
            toggleWishlist={toggleWishlist}
            onNavigate={handleNavigate}
          />
        );
      case 'dashboard':
        return (
          <DashboardView 
            onNavigate={handleNavigate}
            bookingHistory={bookingHistory}
            userProfile={userProfile}
            onUpdateProfile={handleUpdateProfile}
            user={user}
            onSignIn={handleSignIn}
            onSignOut={handleSignOut}
          />
        );
      case 'about':
        return (
          <AboutView />
        );
      case 'contact':
        return (
          <ContactView />
        );
      default:
        return (
          <HomeView 
            onNavigate={handleNavigate} 
            onBookTrip={handleAddNewBooking}
            wishlist={wishlist}
            toggleWishlist={toggleWishlist}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-rich-black text-white flex flex-col justify-between selection:bg-luxury-gold selection:text-black">
      {/* High-fidelity glassmorphism navbar */}
      <Navbar currentView={view} onNavigate={handleNavigate} wishlistCount={wishlist.length} />

      {/* Primary visual body viewport */}
      <main className="flex-grow pt-24 pb-12">
        {renderActiveView()}
      </main>

      {/* Exquisite luxury themed footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Booking Confirmation Success Modal */}
      <AnimatePresence>
        {activeBookingSuccess && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="bg-[#FAF6F0] border border-stone-200 text-stone-900 rounded-3xl max-w-lg w-full p-8 shadow-2xl relative overflow-hidden"
            >
              {/* Gold light burst pattern */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-luxury-gold/20 rounded-full blur-3xl pointer-events-none" />
              
              <button
                onClick={() => setActiveBookingSuccess(null)}
                className="absolute top-5 right-5 p-2 rounded-full hover:bg-stone-200/50 transition-colors cursor-pointer text-stone-500 hover:text-stone-900"
              >
                <X size={18} />
              </button>

              <div className="flex flex-col items-center text-center space-y-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-emerald-500/10 rounded-full animate-ping" />
                  <div className="w-16 h-16 bg-emerald-500/10 text-emerald-600 rounded-full flex items-center justify-center border border-emerald-500/30">
                    <CheckCircle size={32} />
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] tracking-widest text-[#a37e19] font-extrabold uppercase font-mono bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#D4AF37]/30">
                    Reservation Confirmed
                  </span>
                  <h3 className="font-serif text-2xl font-black text-stone-900 tracking-tight">
                    Your bespoke experience is secured
                  </h3>
                  <p className="text-stone-500 text-xs">
                    Wanderly's elite concierge team is already personalizing your upcoming itinerary.
                  </p>
                </div>

                {/* Booking Card Details */}
                <div className="w-full bg-stone-100 rounded-2xl p-5 border border-stone-200 text-left space-y-3.5">
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex-1">
                      <span className="text-[8px] uppercase tracking-widest text-stone-400 font-mono font-bold block">
                        {activeBookingSuccess.type || 'Experience'} Reservation
                      </span>
                      <h4 className="font-serif text-base font-bold text-stone-900 mt-0.5 leading-snug">
                        {activeBookingSuccess.name}
                      </h4>
                    </div>
                    <div className="text-right">
                      <span className="text-[8px] uppercase tracking-widest text-stone-400 font-mono font-bold block">
                        Guaranteed Cost
                      </span>
                      <span className="font-mono text-base font-black text-stone-950 block">
                        ${activeBookingSuccess.amount?.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-stone-200 flex flex-wrap gap-y-2 justify-between items-center text-xs">
                    <div className="flex items-center gap-1.5 text-stone-600 font-semibold">
                      <Calendar size={13} className="text-[#a37e19]" />
                      <span>{activeBookingSuccess.date || 'To be selected'}</span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-[#D4AF37]/10 text-[#a37e19] px-2.5 py-1 rounded-lg border border-[#D4AF37]/20 text-[10px] uppercase font-mono font-bold">
                      <Award size={12} className="fill-[#D4AF37] text-[#D4AF37]" />
                      <span>+{Math.round(activeBookingSuccess.amount * 0.15)} Member Points</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 w-full pt-2">
                  <button
                    onClick={() => {
                      setActiveBookingSuccess(null);
                      handleNavigate('dashboard');
                    }}
                    className="flex-1 px-5 py-3.5 bg-luxury-gold hover:bg-luxury-gold-dark text-stone-950 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 shadow-md hover:shadow-lg hover:shadow-luxury-gold/10"
                  >
                    <span>View Itinerary</span>
                    <ArrowRight size={13} />
                  </button>
                  <button
                    onClick={() => setActiveBookingSuccess(null)}
                    className="flex-1 px-5 py-3.5 border border-stone-300 hover:border-stone-400 hover:bg-stone-200/50 text-stone-700 hover:text-stone-950 rounded-xl text-xs font-extrabold uppercase tracking-widest transition-all cursor-pointer"
                  >
                    Keep Exploring
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
