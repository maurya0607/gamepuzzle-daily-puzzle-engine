export default function Footer() {
  return (
    <footer className="bg-[var(--bs-dark)] text-[var(--bs-light)] text-center py-4">
      <p className="text-sm">
        © {new Date().getFullYear()} Bluestock — All rights reserved.
      </p>
    </footer>
  );
}
