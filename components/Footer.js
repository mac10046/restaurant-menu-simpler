'use client';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <p>&copy; {currentYear} Restaurant Menu. All rights reserved.</p>
        <p className="mt-2">Built with Next.js & Bootstrap</p>
      </div>
    </footer>
  );
}
