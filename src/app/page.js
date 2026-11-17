import Header from './components/Header';
import HeroBanner from './components/HeroBanner';
import LibrarySection from './components/LibrarySection';
import Footer from './components/Footer';
import { initialShows } from './data/shows';

export const instant = false;

export default function App() {
  return (
    <div className="y2k-grid-pattern min-h-screen bg-[#f7f9fb] pt-20 font-body-md text-slate-900 antialiased">
      <Header />
      <main className="mx-auto min-h-screen w-full max-w-[1800px]">
        <HeroBanner total={initialShows.length} />
        <LibrarySection shows={initialShows} />
      </main>
      <Footer />
    </div>
  );
}