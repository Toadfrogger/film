import Header from './components/Header';
import Footer from './components/Footer';
import AmbientBlooms from './components/AmbientBlooms';
import WelcomeBanner from './components/WelcomeBanner';
import ShowsSection from './components/ShowsSection';
import UpNextSection from './components/UpNextSection';
import WeeklyStreakWidget from './components/WeeklyStreakWidget';
import TMDBImporterWidget from './components/TMDBImporterWidget';
import WatchDiaryWidget from './components/WatchDiaryWidget';
import OSTPlayerWidget from './components/OSTPlayerWidget';

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="w-full pt-20 bg-surface min-h-screen">
        <div className="flex flex-col w-full">
          <div className="relative w-full overflow-hidden px-margin-desktop py-space-lg space-y-space-xl">
            <AmbientBlooms />
            <WelcomeBanner />

            <div className="grid grid-cols-12 gap-gutter-desktop">
              <main className="col-span-12 xl:col-span-8 space-y-space-xl">
                <ShowsSection />
                <UpNextSection />
              </main>

              <aside className="col-span-12 xl:col-span-4 space-y-space-lg">
                <WeeklyStreakWidget />
                <TMDBImporterWidget />
                <WatchDiaryWidget />
                <OSTPlayerWidget />
              </aside>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}