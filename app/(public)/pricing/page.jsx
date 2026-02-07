// app/(public)/pricing/page.jsx

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-5xl my-28 px-6">
      <h1 className="text-3xl font-semibold text-foreground">
        Festovee <span className="font-bold">Plus</span>
      </h1>

      <p className="mt-3 text-muted-foreground max-w-xl">
        Upgrade to Festovee Plus for free shipping, exclusive coupons, and
        priority support.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-border bg-background p-6">
          <h2 className="text-xl font-medium">Free</h2>
          <p className="mt-2 text-muted-foreground">₹0 / forever</p>

          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>• Standard shipping</li>
            <li>• Basic coupons</li>
            <li>• Order tracking</li>
          </ul>
        </div>

        <div className="rounded-xl border border-brand-accent bg-background p-6 shadow-lg">
          <h2 className="text-xl font-medium">Plus</h2>
          <p className="mt-2 text-muted-foreground">₹199 / month</p>

          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>• Free shipping</li>
            <li>• Exclusive coupons</li>
            <li>• Early access deals</li>
            <li>• Priority support</li>
          </ul>

          <button
            className="
              mt-6 w-full rounded-md
              bg-brand-accent text-white
              py-2 font-medium
              hover:bg-[#d97706]
              transition active:scale-95
            "
          >
            Upgrade to Plus
          </button>
        </div>
      </div>
    </div>
  );
}
