export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 text-sm py-6 mt-auto">
      <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center">
        <p>© {new Date().getFullYear()} EmpManager. All rights reserved.</p>
        <p className="mt-2 sm:mt-0">Built with React, Express & Tailwind CSS</p>
      </div>
    </footer>
  );
}
