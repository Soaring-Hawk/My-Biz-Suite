import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PrivacyPolicy() {
  useEffect(() => {
    window.scrollTo(0, 0);

    // Inject the FTC policy script dynamically so it executes and populates #ftc_doc_21484
    const existing = document.getElementById("ftc-policy-script");
    if (!existing) {
      const script = document.createElement("script");
      script.id = "ftc-policy-script";
      script.type = "text/javascript";
      script.src = "https://d3r9z8mqrxc6wq.cloudfront.net/101479/doc-21484.js";
      script.async = true;
      document.body.appendChild(script);
    }

    return () => {
      // Clean up on unmount so re-mounting re-runs the script
      const s = document.getElementById("ftc-policy-script");
      if (s) s.remove();
      const container = document.getElementById("ftc_doc_21484");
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
            <h1 className="text-3xl sm:text-4xl font-900 text-gray-900 mb-3">Privacy Policy</h1>
            <p className="text-gray-500 text-sm">
              My Biz Suite is committed to protecting your privacy. Please read this policy carefully.
            </p>
          </div>

          {/* FTC-compliant policy document — populated by the external script */}
          <div className="prose prose-gray max-w-none text-gray-700 leading-relaxed">
            <div id="ftc_doc_21484" />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
