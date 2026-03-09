export default function Loading() {
  return (
    <div className="fixed inset-0 z-[200] bg-white flex items-center justify-center">
      <div className="text-center">
        {/* Spinner */}
        <div className="relative w-20 h-20 mx-auto mb-6">
          <div className="absolute inset-0 border-4 border-gray-200 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-its-blue rounded-full border-t-transparent animate-spin"></div>
          <div
            className="absolute inset-3 border-4 border-its-gold rounded-full border-b-transparent animate-spin"
            style={{ animationDirection: "reverse", animationDuration: "0.7s" }}
          ></div>
        </div>
        <h2 className="text-xl font-semibold text-gray-800 mb-2">Memuat...</h2>
        <p className="text-gray-500 text-sm">Lab AAP ITS</p>
      </div>
    </div>
  );
}
