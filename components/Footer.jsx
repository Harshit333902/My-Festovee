import { assets } from "@/assets/assets";
import { useTheme } from "next-themes";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const Footer = () => {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  const IconStroke = "#d97706";

  const MailIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path
        d="M14.6654 4.66699L8.67136 8.48499C8.46796 8.60313 8.23692 8.66536 8.0017 8.66536C7.76647 8.66536 7.53544 8.60313 7.33203 8.48499L1.33203 4.66699M2.66536 2.66699H13.332C14.0684 2.66699 14.6654 3.26395 14.6654 4.00033V12.0003C14.6654 12.7367 14.0684 13.3337 13.332 13.3337H2.66536C1.92898 13.3337 1.33203 12.7367 1.33203 12.0003V4.00033C1.33203 3.26395 1.92898 2.66699 2.66536 2.66699Z"
        stroke={IconStroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  const PhoneIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path
        d="M9.22003 11.045C9.35772 11.1082 9.51283 11.1227 9.65983 11.086C9.80682 11.0493 9.93692 10.9636 10.0287 10.843L10.2654 10.533C10.3896 10.3674 10.5506 10.233 10.7357 10.1404C10.9209 10.0479 11.125 9.99967 11.332 9.99967H13.332C13.6857 9.99967 14.0248 10.1402 14.2748 10.3902C14.5249 10.6402 14.6654 10.9794 14.6654 11.333V13.333C14.6654 13.6866 14.5249 14.0258 14.2748 14.2758C14.0248 14.5259 13.6857 14.6663 13.332 14.6663C10.1494 14.6663 7.09719 13.4021 4.84675 11.1516C2.59631 8.90119 1.33203 5.84894 1.33203 2.66634C1.33203 2.31272 1.47251 1.97358 1.72256 1.72353C1.9726 1.47348 2.31174 1.33301 2.66536 1.33301H4.66536C5.01899 1.33301 5.35812 1.47348 5.60817 1.72353C5.85822 1.97358 5.9987 2.31272 5.9987 2.66634V4.66634C5.9987 4.87333 5.9505 5.07749 5.85793 5.26263C5.76536 5.44777 5.63096 5.60881 5.46536 5.73301L5.15336 5.96701C5.03098 6.06046 4.94471 6.1934 4.90923 6.34324C4.87374 6.49308 4.89122 6.65059 4.9587 6.78901C5.86982 8.63959 7.36831 10.1362 9.22003 11.045Z"
        stroke={IconStroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  const WhatsAppIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 2a10 10 0 0 0-8.45 15.37L2 22l4.78-1.49A10 10 0 1 0 12 2Z"
        stroke={IconStroke}
        strokeWidth="1.5"
      />
    </svg>
  );

  const TwitterIcon = () => (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
      <path
        d="M18.3346 3.33368C18.3346 3.33368 17.7513 5.08368 16.668 6.16701C18.0013 14.5003 8.83464 20.5837 1.66797 15.8337C3.5013 15.917 5.33464 15.3337 6.66797 14.167C2.5013 12.917 0.417969 8.00034 2.5013 4.16701C4.33464 6.33368 7.16797 7.58368 10.0013 7.50034C9.2513 4.00034 13.3346 2.00034 15.8346 4.33368C16.7513 4.33368 18.3346 3.33368 18.3346 3.33368Z"
        stroke={IconStroke}
        strokeWidth="1.5"
      />
    </svg>
  );

  const linkSections = [
    {
      title: "ABOUT",
      links: [
        { text: "About Festovee", path: "/about" },
        { text: "Careers", path: "/career" },
        { text: "Help Center", path: "/help-center" },
      ],
    },
    {
      title: "PAYMENTS & PROTECTION",
      links: [
        { text: "Safe & Easy Payments", path: "/safe-payments" },
        { text: "Money Back Guarantee", path: "/money-back" },
      ],
    },
    {
      title: "CUSTOMER POLICIES",
      links: [
        { text: "FAQ", path: "/faq" },
        { text: "Track Orders", path: "/track-orders" },
        { text: "Refunds", path: "/refunds" },
        { text: "Privacy Policy", path: "/privacy-policy" },
        { text: "Terms & Conditions", path: "/terms-and-conditions" },
        { text: "Terms of Use", path: "/terms-of-use" },
      ],
    },
    {
      title: "USEFUL LINKS",
      links: [
        { text: "Become Plus Member", path: "/pricing" },
        { text: "Create Your Store", path: "/create-store" },
      ],
    },
    {
      title: "CONTACT",
      links: [
        {
          text: "WhatsApp",
          path: "https://wa.me/917404452903",
          icon: WhatsAppIcon,
        },
        {
          text: "info@festovee.com",
          path: "mailto:info@festovee.com",
          icon: MailIcon,
        },
        {
          text: "+91 74044 52903",
          path: "tel:+917404452903",
          icon: PhoneIcon,
        },
        {
          text: "Twitter / X",
          path: "https://x.com/festovee",
          icon: TwitterIcon,
        },
      ],
    },
  ];

  return (
    <footer
      className=" bg-linear-to-br from-orange-50 via-white to-orange-100
            dark:bg-card dark:from-transparent dark:via-transparent dark:to-transparent
            shadow-lg dark:shadow-none"
    >
      <hr className="border-border/60" />

      <div className="mx-6">
        <div className="max-w-7xl mx-auto">
          <div
            className="
              grid gap-10 py-12 border-b border-border/60
              grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6
              text-sm text-muted-foreground
            "
          >
            {/* LOGO */}
            <div className="lg:col-span-2">
              <Link href="/" className="flex items-end text-4xl font-semibold">
                <span className="relative inline-flex items-end">
                  {mounted && resolvedTheme && (
                    <Image
                      src={
                        resolvedTheme === "dark" ? assets.logoDark : assets.logo
                      }
                      alt="Festovee"
                      className="w-9 h-auto"
                    />
                  )}

                  <span className="text-3xl relative top-1.5">
                    <span className="text-brand-accent">Fes</span>
                    <span className="dark:text-[#FBF9F7] text-brand-neutral">
                      tovee
                    </span>
                    <span className="text-brand-accent text-4xl leading-none">
                      .
                    </span>
                  </span>

                  <span className="absolute -top-2 -right-2 px-2.5 py-0.5 rounded-full text-xs font-semibold text-white bg-brand-accent">
                    plus
                  </span>
                </span>
              </Link>

              <p className="mt-6 max-w-md text-muted-foreground">
                Welcome to Festovee — your ultimate destination for smart,
                modern, and future-ready products.
              </p>
            </div>

            {/* LINKS */}
            {linkSections.map((section, index) => (
              <div key={index}>
                <h3 className="font-medium text-slate-800 dark:text-foreground mb-4">
                  {section.title}
                </h3>
                <ul className="space-y-2.5">
                  {section.links.map((link, i) => (
                    <li key={i} className="flex items-center gap-2">
                      {link.icon && <link.icon />}
                      <Link
                        href={link.path}
                        target={
                          link.path.startsWith("http") ? "_blank" : "_self"
                        }
                        className="hover:text-[#ea8813ff] transition-colors"
                      >
                        {link.text}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="py-4 text-sm text-center text-muted-foreground">
            © 2025{" "}
            <span className="text-[#ea8813ff] font-medium">Festovee</span>. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
