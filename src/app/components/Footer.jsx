
export default function Footer() {
  return (
    <footer className="mt-12 border-t
                       border-outline py-6 text-center">

      <p className="text-xs uppercase
                    tracking-[0.2em] text-muted">
        ✧ Made for the love of cinema ✧
      </p>

      <p className="mt-2 text-xs text-muted">
        CineLog © {new Date().getFullYear()}
      </p>

    </footer>
  );
}
