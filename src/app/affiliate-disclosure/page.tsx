import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Affiliate Disclosure – ShutUpAndCartIt",
  description: "Our affiliate disclosure and relationship with product vendors.",
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="min-h-screen bg-[#050505] pt-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-black text-white mb-6">Affiliate Disclosure</h1>
        <div className="glass-card rounded-2xl p-8 space-y-6 text-[#9CA3AF] leading-relaxed">
          <p>
            <strong className="text-white">Last updated: {new Date().toLocaleDateString()}</strong>
          </p>
          <p>
            ShutUpAndCartIt participates in various affiliate marketing programs, including Amazon Associates, and may earn commissions when you click on links and make qualifying purchases.
          </p>
          <p>
            This means if you click on a product link on our site and then buy something, we may receive a small commission at no extra cost to you.
          </p>
          <h2 className="text-xl font-bold text-white mt-8 mb-3">Our Commitment to You</h2>
          <p>
            Affiliate relationships <strong className="text-white">never influence</strong> our product recommendations or reviews. We only feature products we believe are genuinely worth buying. Our editorial integrity is non-negotiable.
          </p>
          <p>
            All affiliate links are clearly identifiable. Products are selected based on quality, value, and our actual experience with them—not on commission rates.
          </p>
          <h2 className="text-xl font-bold text-white mt-8 mb-3">How It Works</h2>
          <p>
            When you click a &quot;Get Deal&quot; or &quot;View Deal&quot; button on ShutUpAndCartIt, you are taken to a third-party retailer. If you make a purchase within a certain timeframe, we receive a small commission.
          </p>
          <p>
            These commissions help us continue to test products, write honest reviews, and keep this site running without charging you anything.
          </p>
        </div>
      </div>
    </div>
  );
}
