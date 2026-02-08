// "use client";

// import { usePathname } from "next/navigation";
// import {
//   HomeIcon,
//   LayoutListIcon,
//   SquarePenIcon,
//   SquarePlusIcon,
//   ChevronLeft,
//   ChevronRight,
//   Loader2,
//   Camera,
// } from "lucide-react";
// import Image from "next/image";
// import Link from "next/link";
// import { Button } from "@/components/ui/button";
// import { useRef, useState } from "react";
// import axios from "axios";

// const StoreSidebar = ({ storeInfo }) => {
//   const pathname = usePathname();
//   const [collapsed, setCollapsed] = useState(false);

//   const [logo, setLogo] = useState(storeInfo?.logo);
//   const [loading, setLoading] = useState(false);

//   const fileInputRef = useRef(null);
//   const rollbackLogoRef = useRef(storeInfo?.logo);

//   const sidebarLinks = [
//     { name: "Dashboard", href: "/store", icon: HomeIcon },
//     { name: "Add Product", href: "/store/add-product", icon: SquarePlusIcon },
//     {
//       name: "Manage Product",
//       href: "/store/manage-product",
//       icon: SquarePenIcon,
//     },
//     { name: "Orders", href: "/store/orders", icon: LayoutListIcon },
//   ];

//   const handleLogoClick = () => {
//     if (!loading) {
//       fileInputRef.current?.click();
//     }
//   };

//   const handleFileChange = async (e) => {
//     const file = e.target.files?.[0];
//     if (!file) return;

//     // optimistic preview
//     const previewUrl = URL.createObjectURL(file);
//     rollbackLogoRef.current = logo;
//     setLogo(previewUrl);
//     setLoading(true);

//     try {
//       const formData = new FormData();
//       formData.append("file", file);

//       const { data } = await axios.post("/api/store/logo", formData, {
//         headers: {
//           "Content-Type": "multipart/form-data",
//         },
//       });

//       setLogo(data.logo);
//     } catch (error) {
//       console.error("Store logo upload failed:", error);
//       setLogo(rollbackLogoRef.current); // rollback on failure
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <aside
//       className={`
//         relative h-full
//         border-r border-slate-200 dark:border-border/60
//         bg-background
//         transition-all duration-300 ease-in-out
//         ${collapsed ? "w-16" : "w-60"}
//       `}
//     >
//       {/* Collapse Toggle */}
//       <Button
//         variant="ghost"
//         size="icon"
//         onClick={() => setCollapsed(!collapsed)}
//         className="
//           absolute -right-3 top-6 z-10
//           h-7 w-7 rounded-full
//           bg-background border border-border
//           shadow-sm
//           hover:bg-muted
//         "
//       >
//         {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
//       </Button>

//       {/* Store Info */}
//       <div className="flex flex-col items-center gap-3 pt-8 px-3">
//         <div
//           onClick={handleLogoClick}
//           className="relative cursor-pointer group rounded-full"
//         >
//           <Image
//             src={logo}
//             alt="Store logo"
//             width={56}
//             height={56}
//             className="rounded-full shadow-md"
//           />

//           {/* Hover overlay */}
//           {!loading && (
//             <div
//               className="
//                 absolute inset-0
//                 rounded-full
//                 bg-black/40
//                 opacity-0 group-hover:opacity-100
//                 flex items-center justify-center
//                 transition
//               "
//             >
//               <Camera size={16} className="text-white" />
//             </div>
//           )}

//           {/* Loader */}
//           {loading && (
//             <div
//               className="
//                 absolute inset-0
//                 rounded-full
//                 bg-background/80
//                 flex items-center justify-center
//               "
//             >
//               <Loader2 size={18} className="animate-spin" />
//             </div>
//           )}
//         </div>

//         <input
//           ref={fileInputRef}
//           type="file"
//           accept="image/*"
//           hidden
//           onChange={handleFileChange}
//         />

//         {!collapsed && (
//           <p className="text-slate-700 dark:text-foreground font-medium text-sm text-center">
//             {storeInfo?.name}
//           </p>
//         )}
//       </div>

//       {/* Navigation */}
//       <nav className="mt-8 space-y-1">
//         {sidebarLinks.map((link, index) => {
//           const active = pathname === link.href;

//           return (
//             <Link key={index} href={link.href}>
//               <Button
//                 variant="ghost"
//                 className={`
//                   relative w-full rounded-none
//                   justify-${collapsed ? "center" : "start"}
//                   gap-3 px-3
//                   text-slate-500 dark:text-muted-foreground
//                   hover:bg-slate-50 dark:hover:bg-muted
//                   ${active && "bg-slate-100 dark:bg-muted"}
//                 `}
//               >
//                 <link.icon size={18} />

//                 {!collapsed && <span className="text-sm">{link.name}</span>}

//                 {active && (
//                   <span
//                     className="
//                       absolute right-0 top-1.5 bottom-1.5
//                       w-1 sm:w-1.5 rounded-l
//                       bg-brand-accent
//                     "
//                   />
//                 )}
//               </Button>
//             </Link>
//           );
//         })}
//       </nav>
//     </aside>
//   );
// };

// export default StoreSidebar;
 








//Harshit 

"use client";

import { usePathname } from "next/navigation";
import {
  HomeIcon,
  LayoutListIcon,
  SquarePenIcon,
  SquarePlusIcon,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Camera,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useRef, useState } from "react";
import axios from "axios";
import AvatarCropper from "@/components/AvatarCropper"; // ✅ added

const StoreSidebar = ({ storeInfo }) => {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  const [logo, setLogo] = useState(storeInfo?.logo);
  const [loading, setLoading] = useState(false);

  // ✅ crop state
  const [cropImage, setCropImage] = useState(null);

  const fileInputRef = useRef(null);
  const rollbackLogoRef = useRef(storeInfo?.logo);

  const sidebarLinks = [
    { name: "Dashboard", href: "/store", icon: HomeIcon },
    { name: "Add Product", href: "/store/add-product", icon: SquarePlusIcon },
    {
      name: "Manage Product",
      href: "/store/manage-product",
      icon: SquarePenIcon,
    },
    { name: "Orders", href: "/store/orders", icon: LayoutListIcon },
  ];

  const handleLogoClick = () => {
    if (!loading) {
      fileInputRef.current?.click();
    }
  };

  // 🔄 open cropper instead of upload
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;

    const reader = new FileReader();
    reader.onload = () => setCropImage(reader.result);
    reader.readAsDataURL(file);
  };

  // ✅ upload cropped logo
  const handleCroppedUpload = async (blob) => {
    rollbackLogoRef.current = logo;
    const previewUrl = URL.createObjectURL(blob);
    setLogo(previewUrl);
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("file", blob, "logo.jpg");

      const { data } = await axios.post("/api/store/logo", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setLogo(data.logo);
    } catch (error) {
      console.error("Store logo upload failed:", error);
      setLogo(rollbackLogoRef.current); // rollback
    } finally {
      setLoading(false);
      setCropImage(null);
    }
  };

  return (
    <>
      <aside
        className={`
          relative h-full
          border-r border-slate-200 dark:border-border/60
          bg-background
          transition-all duration-300 ease-in-out
          ${collapsed ? "w-16" : "w-60"}
        `}
      >
        {/* Collapse Toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed(!collapsed)}
          className="
            absolute -right-3 top-6 z-10
            h-7 w-7 rounded-full
            bg-background border border-border
            shadow-sm
            hover:bg-muted
          "
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </Button>

        {/* Store Info */}
        <div className="flex flex-col items-center gap-3 pt-8 px-3">
          <div
            onClick={handleLogoClick}
            className="relative cursor-pointer group rounded-full"
          >
            <Image
              src={logo}
              alt="Store logo"
              width={56}
              height={56}
              className="rounded-full shadow-md"
            />

            {!loading && (
              <div className="
                absolute inset-0 rounded-full
                bg-black/40 opacity-0
                group-hover:opacity-100
                flex items-center justify-center transition
              ">
                <Camera size={16} className="text-white" />
              </div>
            )}

            {loading && (
              <div className="
                absolute inset-0 rounded-full
                bg-background/80
                flex items-center justify-center
              ">
                <Loader2 size={18} className="animate-spin" />
              </div>
            )}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            hidden
            onChange={handleFileChange}
          />

          {!collapsed && (
            <p className="text-slate-700 dark:text-foreground font-medium text-sm text-center">
              {storeInfo?.name}
            </p>
          )}
        </div>

        {/* Navigation */}
        <nav className="mt-8 space-y-1">
          {sidebarLinks.map((link, index) => {
            const active = pathname === link.href;

            return (
              <Link key={index} href={link.href}>
                <Button
                  variant="ghost"
                  className={`
                    relative w-full rounded-none
                    justify-${collapsed ? "center" : "start"}
                    gap-3 px-3
                    text-slate-500 dark:text-muted-foreground
                    hover:bg-slate-50 dark:hover:bg-muted
                    ${active && "bg-slate-100 dark:bg-muted"}
                  `}
                >
                  <link.icon size={18} />
                  {!collapsed && <span className="text-sm">{link.name}</span>}
                </Button>
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* ================= 1:1 CROP MODAL ================= */}
      {cropImage && (
        <AvatarCropper
          image={cropImage}
          onCancel={() => setCropImage(null)}
          onSave={handleCroppedUpload}
        />
      )}
    </>
  );
};

export default StoreSidebar;
