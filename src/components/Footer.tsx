export default function Footer() {
  return (
    <footer className=".bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 text-white text-center py-4">
      <p className="text-sm">
        © {new Date().getFullYear()} Munawar Sultana Business. All rights reserved.
      </p>
    </footer>
  );
}
