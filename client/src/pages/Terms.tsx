import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Terms() {
  useEffect(() => {
    window.scrollTo(0, 0);

    // Inject the FTC Terms & Conditions script dynamically so it executes and populates #ftc_doc_21485
    const existing = document.getElementById("ftc-terms-script");
    if (!existing) {
      const script = document.createElement("script");
      script.id = "ftc-terms-script";
      script.type = "text/javascript";
      script.src = "https://d3r9z8mqrxc6wq.cloudfront.net/101479/doc-21485.js";
      script.async = true;
      document.body.appendChild(script);
    }

    return () => {
      // Clean up on unmount so re-mounting re-runs the script
      const s = document.getElementById("ftc-terms-script");
      if (s) s.remove();
      const container = document.getElementById("ftc_doc_21485");
      if (container) container.innerHTML = "";
    };
  }, []);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />
      <main className="flex-1 pt-24 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page header */}
          <div className="mb-10 border-b border-gray-200 pb-8">
            <h1 className="text-3xl sm:text-4xl font-900 text-gray-900 mb-3">Terms &amp; Conditions</h1>
            <p className="text-gray-500 text-sm">
              Please read these terms carefully before using My Biz Suite's platform and services.
            </p>
          </div>

          {/* FTC-compliant terms document — populated by the external script */}
          <div className="prose prose-gray max-w-none text-gray-700 leading-relaxed">
            <div id="ftc_doc_21485" />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
