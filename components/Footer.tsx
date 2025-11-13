export default function Footer() {
  return (
    <footer className="bg-white border-t mt-10">
      <div className="container mx-auto px-4 py-6 text-center">
        <p className="text-gray-600 text-sm">
          © {new Date().getFullYear()} <span className="text-green-700 font-semibold">PowerOfAum</span>.  
          All rights reserved.
        </p>

        <p className="text-gray-500 text-xs mt-2">
          Guided by Crowbar Ventures
        </p>
      </div>
    </footer>
  );
}
