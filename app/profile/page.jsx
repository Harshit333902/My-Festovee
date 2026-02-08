// "use client";

// import { motion } from "framer-motion";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Separator } from "@/components/ui/separator";
// import Image from "next/image";
// import { Camera, Trash2, Lock, Store, Pencil, Loader2 } from "lucide-react";
// import { useEffect, useRef, useState } from "react";
// import { useRouter } from "next/navigation";
// import { useSession, signOut } from "next-auth/react";
// import axios from "axios";
// import toast from "react-hot-toast";
// import Loading from "@/components/Loading";

// export default function ProfilePage() {
//   const router = useRouter();
//   const { status } = useSession();
//   const fileInputRef = useRef(null);

//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [imageUploading, setImageUploading] = useState(false);

//   // profile
//   const [name, setName] = useState("");

//   // password
//   const [currentPassword, setCurrentPassword] = useState("");
//   const [newPassword, setNewPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");

//   /* ================= FETCH PROFILE ================= */
//   useEffect(() => {
//     if (status === "authenticated") {
//       axios
//         .get("/api/profile")
//         .then((res) => {
//           setUser(res.data.user);
//           setName(res.data.user.name);
//         })
//         .catch(() => toast.error("Failed to load profile"))
//         .finally(() => setLoading(false));
//     }
//   }, [status]);

//   if (status === "loading" || loading) return <Loading />;

//   const hasPassword = Boolean(user?.passwordSet);

//   /* ================= IMAGE UPLOAD ================= */
//   const handleAvatarClick = () => {
//     fileInputRef.current?.click();
//   };

//   const handleImageChange = async (e) => {
//     const file = e.target.files?.[0];
//     if (!file) return;

//     if (!file.type.startsWith("image/")) {
//       return toast.error("Please upload an image file");
//     }

//     const formData = new FormData();
//     formData.append("file", file);

//     try {
//       setImageUploading(true);

//       const { data } = await axios.post("/api/profile/avatar", formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });

//       // 🔥 optimistic UI update
//       setUser((prev) => ({
//         ...prev,
//         image: data.image,
//       }));

//       toast.success("Profile photo updated");
//     } catch (err) {
//       toast.error("Failed to upload image");
//     } finally {
//       setImageUploading(false);
//     }
//   };

//   /* ================= UPDATE PROFILE ================= */
//   const handleProfileUpdate = async () => {
//     try {
//       await axios.patch("/api/profile/update", { name });
//       setUser((prev) => ({ ...prev, name }));
//       toast.success("Profile updated");
//     } catch {
//       toast.error("Failed to update profile");
//     }
//   };

//   /* ================= PASSWORD ================= */
//   const handlePasswordSubmit = async () => {
//     if (newPassword !== confirmPassword) {
//       return toast.error("Passwords do not match");
//     }

//     try {
//       await axios.patch("/api/profile/password", {
//         currentPassword: hasPassword ? currentPassword : undefined,
//         newPassword,
//       });

//       toast.success(
//         hasPassword ? "Password updated" : "Password set successfully",
//       );

//       setCurrentPassword("");
//       setNewPassword("");
//       setConfirmPassword("");
//     } catch (err) {
//       toast.error(err?.response?.data?.error || "Password update failed");
//     }
//   };

//   /* ================= DELETE ACCOUNT ================= */
//   const handleDeleteAccount = async () => {
//     if (!confirm("This action is irreversible. Continue?")) return;

//     try {
//       await axios.delete("/api/profile/delete");
//       toast.success("Account deleted");
//       signOut({ callbackUrl: "/" });
//     } catch {
//       toast.error("Failed to delete account");
//     }
//   };

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 24 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.45 }}
//       className="max-w-4xl mx-auto my-16 px-4"
//     >
//       <h1 className="text-3xl font-semibold mb-8">Profile</h1>

//       {/* ================= ACCOUNT INFO ================= */}
//       <Card className="mb-8">
//         <CardHeader>
//           <CardTitle>Account Information</CardTitle>
//         </CardHeader>

//         <CardContent className="flex gap-6 max-md:flex-col">
//           {/* Avatar */}
//           <div className="relative w-28 h-28 shrink-0 group">
//             <Image
//               src={user.image || "/profile_pic1.jpg"}
//               alt="Profile"
//               fill
//               className="rounded-full object-cover"
//             />

//             <button
//               onClick={handleAvatarClick}
//               className="
//                 absolute inset-0 flex items-center justify-center
//                 bg-black/40 text-white opacity-0
//                 group-hover:opacity-100 transition
//                 rounded-full
//               "
//             >
//               {imageUploading ? (
//                 <Loader2 className="animate-spin" />
//               ) : (
//                 <Camera size={18} />
//               )}
//             </button>

//             <input
//               ref={fileInputRef}
//               type="file"
//               accept="image/*"
//               hidden
//               onChange={handleImageChange}
//             />
//           </div>

//           {/* Info */}
//           <div className="flex-1 space-y-4 text-sm">
//             <div>
//               <label className="text-muted-foreground text-xs">Full Name</label>
//               <div className="relative">
//                 <Input value={name} onChange={(e) => setName(e.target.value)} />
//                 <Pencil
//                   size={14}
//                   className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
//                 />
//               </div>
//             </div>

//             <Separator />

//             <p>
//               <span className="text-muted-foreground">Email:</span> {user.email}
//             </p>

//             <p>
//               <span className="text-muted-foreground">Joined:</span>{" "}
//               {new Date(user.createdAt).toDateString()}
//             </p>

//             <Button onClick={handleProfileUpdate}>Save Changes</Button>
//           </div>
//         </CardContent>
//       </Card>

//       {/* ================= PASSWORD ================= */}
//       <Card className="mb-8">
//         <CardHeader>
//           <CardTitle className="flex items-center gap-2">
//             <Lock size={18} />
//             {hasPassword ? "Change Password" : "Set Your Password"}
//           </CardTitle>
//         </CardHeader>

//         <CardContent className="space-y-4 max-w-sm">
//           {hasPassword && (
//             <Input
//               type="password"
//               placeholder="Current password"
//               value={currentPassword}
//               onChange={(e) => setCurrentPassword(e.target.value)}
//             />
//           )}

//           <Input
//             type="password"
//             placeholder="New password"
//             value={newPassword}
//             onChange={(e) => setNewPassword(e.target.value)}
//           />

//           <Input
//             type="password"
//             placeholder="Confirm new password"
//             value={confirmPassword}
//             onChange={(e) => setConfirmPassword(e.target.value)}
//           />

//           <Button onClick={handlePasswordSubmit}>
//             {hasPassword ? "Update Password" : "Set Password"}
//           </Button>

//           <button
//             onClick={() => router.push("/auth/forgot-password")}
//             className="text-xs text-brand-accent hover:underline ml-4"
//           >
//             Forgot password?
//           </button>
//         </CardContent>
//       </Card>

//       {/* ================= STORE ================= */}
//       <Card className="mb-8">
//         <CardHeader>
//           <CardTitle className="flex items-center gap-2">
//             <Store size={18} /> Store Status
//           </CardTitle>
//         </CardHeader>

//         <CardContent>
//           {user.store ? (
//             <Button onClick={() => router.push("/store")}>
//               Go to Store Dashboard
//             </Button>
//           ) : (
//             <Button onClick={() => router.push("/create-store")}>
//               Apply for Store
//             </Button>
//           )}
//         </CardContent>
//       </Card>

//       {/* ================= DANGER ================= */}
//       <Card className="border-red-500/40">
//         <CardHeader>
//           <CardTitle className="text-red-600">Danger Zone</CardTitle>
//         </CardHeader>

//         <CardContent>
//           <Separator className="mb-4" />
//           <Button
//             variant="destructive"
//             className="flex items-center gap-2"
//             onClick={handleDeleteAccount}
//           >
//             <Trash2 size={16} />
//             Delete Account
//           </Button>
//         </CardContent>
//       </Card>
//     </motion.div>
//   );
// }

// "use client";

// import { motion } from "framer-motion";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Separator } from "@/components/ui/separator";
// import Image from "next/image";
// import {
//   Camera,
//   Trash2,
//   Lock,
//   Store,
//   Pencil,
//   Loader2,
//   ArrowLeft,
// } from "lucide-react";
// import { useEffect, useRef, useState } from "react";
// import { useRouter } from "next/navigation";
// import { useSession, signOut } from "next-auth/react";
// import axios from "axios";
// import toast from "react-hot-toast";
// import Loading from "@/components/Loading";
// import Link from "next/link";

// export default function ProfilePage() {
//   const router = useRouter();
//   const fileInputRef = useRef(null);

//   const { data: session, status, update } = useSession();

//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [imageUploading, setImageUploading] = useState(false);

//   // profile
//   const [name, setName] = useState("");

//   // password
//   const [currentPassword, setCurrentPassword] = useState("");
//   const [newPassword, setNewPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");

//   /* ================= FETCH PROFILE ================= */
//   useEffect(() => {
//     if (status === "authenticated") {
//       axios
//         .get("/api/profile")
//         .then((res) => {
//           setUser(res.data.user);
//           setName(res.data.user.name);
//         })
//         .catch(() => toast.error("Failed to load profile"))
//         .finally(() => setLoading(false));
//     }
//   }, [status]);

//   if (status === "loading" || loading) return <Loading />;

//   const hasPassword = Boolean(user?.passwordSet);

//   /* ================= IMAGE UPLOAD ================= */
//   const handleAvatarClick = () => {
//     fileInputRef.current?.click();
//   };

//   const handleImageChange = async (e) => {
//     const file = e.target.files?.[0];
//     if (!file) return;

//     if (!file.type.startsWith("image/")) {
//       return toast.error("Please upload an image file");
//     }

//     const formData = new FormData();
//     formData.append("file", file);

//     try {
//       setImageUploading(true);

//       const { data } = await axios.post("/api/profile/avatar", formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });

//       // optimistic UI update (Profile page)
//       setUser((prev) => ({
//         ...prev,
//         image: data.image,
//       }));

//       // sync NextAuth session (Navbar updates instantly)
//       await update({
//         image: data.image,
//       });

//       toast.success("Profile photo updated");
//     } catch (err) {
//       toast.error("Failed to upload image");
//     } finally {
//       setImageUploading(false);
//     }
//   };

//   /* ================= UPDATE PROFILE ================= */
//   const handleProfileUpdate = async () => {
//     try {
//       await axios.patch("/api/profile/update", { name });

//       setUser((prev) => ({ ...prev, name }));

//       // optional: keep session name in sync
//       await update({ name });

//       toast.success("Profile updated");
//     } catch {
//       toast.error("Failed to update profile");
//     }
//   };

//   /* ================= PASSWORD ================= */
//   const handlePasswordSubmit = async () => {
//     if (newPassword !== confirmPassword) {
//       return toast.error("Passwords do not match");
//     }

//     try {
//       await axios.patch("/api/profile/password", {
//         currentPassword: hasPassword ? currentPassword : undefined,
//         newPassword,
//       });

//       toast.success(
//         hasPassword ? "Password updated" : "Password set successfully",
//       );

//       setCurrentPassword("");
//       setNewPassword("");
//       setConfirmPassword("");
//     } catch (err) {
//       toast.error(err?.response?.data?.error || "Password update failed");
//     }
//   };

//   /* ================= DELETE ACCOUNT ================= */
//   const handleDeleteAccount = async () => {
//     if (!confirm("This action is irreversible. Continue?")) return;

//     try {
//       await axios.delete("/api/profile/delete");
//       toast.success("Account deleted");
//       signOut({ callbackUrl: "/" });
//     } catch {
//       toast.error("Failed to delete account");
//     }
//   };

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 24 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.45 }}
//       className="max-w-4xl mx-auto my-16 px-4"
//     >
//       <Link
//         href="/"
//         className="
//       inline-flex items-center gap-2 mb-4
//       text-sm font-medium text-muted-foreground
//       hover:text-[#ea8813ff]
//       transition
//     "
//       >
//         <ArrowLeft className="w-4 h-4" />
//         Back to Home
//       </Link>
//       <h1 className="text-3xl font-semibold mb-8">Profile</h1>

//       {/* ================= ACCOUNT INFO ================= */}
//       <Card className="mb-8">
//         <CardHeader>
//           <CardTitle>Account Information</CardTitle>
//         </CardHeader>

//         <CardContent className="flex gap-6 max-md:flex-col">
//           {/* Avatar */}
//           <div className="relative w-28 h-28 shrink-0 group">
//             <Image
//               src={user.image || "/profile_pic1.jpg"}
//               alt="Profile"
//               fill
//               className="rounded-full object-cover"
//             />

//             <button
//               onClick={handleAvatarClick}
//               className="
//                 absolute inset-0 flex items-center justify-center
//                 bg-black/40 text-white opacity-0
//                 group-hover:opacity-100 transition
//                 rounded-full
//               "
//             >
//               {imageUploading ? (
//                 <Loader2 className="animate-spin" />
//               ) : (
//                 <Camera size={18} />
//               )}
//             </button>

//             <input
//               ref={fileInputRef}
//               type="file"
//               accept="image/*"
//               hidden
//               onChange={handleImageChange}
//             />
//           </div>

//           {/* Info */}
//           <div className="flex-1 space-y-4 text-sm">
//             <div>
//               <label className="text-muted-foreground text-xs">Full Name</label>
//               <div className="relative">
//                 <Input value={name} onChange={(e) => setName(e.target.value)} />
//                 <Pencil
//                   size={14}
//                   className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
//                 />
//               </div>
//             </div>

//             <Separator />

//             <p>
//               <span className="text-muted-foreground">Email:</span> {user.email}
//             </p>

//             <p>
//               <span className="text-muted-foreground">Joined:</span>{" "}
//               {new Date(user.createdAt).toDateString()}
//             </p>

//             <Button onClick={handleProfileUpdate}>Save Changes</Button>
//           </div>
//         </CardContent>
//       </Card>

//       {/* ================= PASSWORD ================= */}
//       <Card className="mb-8">
//         <CardHeader>
//           <CardTitle className="flex items-center gap-2">
//             <Lock size={18} />
//             {hasPassword ? "Change Password" : "Set Your Password"}
//           </CardTitle>
//         </CardHeader>

//         <CardContent className="space-y-4 max-w-sm">
//           {hasPassword && (
//             <Input
//               type="password"
//               placeholder="Current password"
//               value={currentPassword}
//               onChange={(e) => setCurrentPassword(e.target.value)}
//             />
//           )}

//           <Input
//             type="password"
//             placeholder="New password"
//             value={newPassword}
//             onChange={(e) => setNewPassword(e.target.value)}
//           />

//           <Input
//             type="password"
//             placeholder="Confirm new password"
//             value={confirmPassword}
//             onChange={(e) => setConfirmPassword(e.target.value)}
//           />

//           <Button onClick={handlePasswordSubmit}>
//             {hasPassword ? "Update Password" : "Set Password"}
//           </Button>

//           <button
//             onClick={() => router.push("/auth/forgot-password")}
//             className="text-xs text-brand-accent hover:underline ml-4"
//           >
//             Forgot password?
//           </button>
//         </CardContent>
//       </Card>

//       {/* ================= STORE ================= */}
//       <Card className="mb-8">
//         <CardHeader>
//           <CardTitle className="flex items-center gap-2">
//             <Store size={18} /> Store Status
//           </CardTitle>
//         </CardHeader>

//         <CardContent>
//           {user.store ? (
//             <Button onClick={() => router.push("/store")}>
//               Go to Store Dashboard
//             </Button>
//           ) : (
//             <Button onClick={() => router.push("/create-store")}>
//               Apply for Store
//             </Button>
//           )}
//         </CardContent>
//       </Card>

//       {/* ================= DANGER ================= */}
//       <Card className="border-red-500/40">
//         <CardHeader>
//           <CardTitle className="text-red-600">Danger Zone</CardTitle>
//         </CardHeader>

//         <CardContent>
//           <Separator className="mb-4" />
//           <Button
//             variant="destructive"
//             className="flex items-center gap-2"
//             onClick={handleDeleteAccount}
//           >
//             <Trash2 size={16} />
//             Delete Account
//           </Button>
//         </CardContent>
//       </Card>
//     </motion.div>
//   );
// }
 


// Harshit Dhyani

"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import {
  Camera,
  Trash2,
  Lock,
  Store,
  Pencil,
  Loader2,
  ArrowLeft,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import axios from "axios";
import toast from "react-hot-toast";
import Loading from "@/components/Loading";
import Link from "next/link";
import AvatarCropper from "@/components/AvatarCropper";

export default function ProfilePage() {
  const router = useRouter();
  const fileInputRef = useRef(null);

  const { status, update } = useSession();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imageUploading, setImageUploading] = useState(false);

  // ✅ crop state
  const [cropImage, setCropImage] = useState(null);

  // profile
  const [name, setName] = useState("");

  // password
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  /* ================= FETCH PROFILE ================= */
  useEffect(() => {
    if (status === "authenticated") {
      axios
        .get("/api/profile")
        .then((res) => {
          setUser(res.data.user);
          setName(res.data.user.name);
        })
        .catch(() => toast.error("Failed to load profile"))
        .finally(() => setLoading(false));
    }
  }, [status]);

  if (status === "loading" || loading) return <Loading />;

  const hasPassword = Boolean(user?.passwordSet);

  /* ================= IMAGE ================= */
  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  // 🔄 open cropper instead of direct upload
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) {
      return toast.error("Please upload an image file");
    }

    const reader = new FileReader();
    reader.onload = () => setCropImage(reader.result);
    reader.readAsDataURL(file);
  };

  const handleCroppedUpload = async (blob) => {
    const formData = new FormData();
    formData.append("file", blob, "avatar.jpg");

    try {
      setImageUploading(true);

      const { data } = await axios.post("/api/profile/avatar", formData);

      setUser((prev) => ({ ...prev, image: data.image }));
      await update({ image: data.image });

      toast.success("Profile photo updated");
    } catch {
      toast.error("Failed to upload image");
    } finally {
      setImageUploading(false);
      setCropImage(null);
    }
  };

  /* ================= PROFILE ================= */
  const handleProfileUpdate = async () => {
    try {
      await axios.patch("/api/profile/update", { name });
      setUser((prev) => ({ ...prev, name }));
      await update({ name });
      toast.success("Profile updated");
    } catch {
      toast.error("Failed to update profile");
    }
  };

  /* ================= PASSWORD ================= */
  const handlePasswordSubmit = async () => {
    if (newPassword !== confirmPassword) {
      return toast.error("Passwords do not match");
    }

    try {
      await axios.patch("/api/profile/password", {
        currentPassword: hasPassword ? currentPassword : undefined,
        newPassword,
      });

      toast.success(hasPassword ? "Password updated" : "Password set");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      toast.error(err?.response?.data?.error || "Password update failed");
    }
  };

  /* ================= DELETE ================= */
  const handleDeleteAccount = async () => {
    if (!confirm("This action is irreversible. Continue?")) return;

    try {
      await axios.delete("/api/profile/delete");
      toast.success("Account deleted");
      signOut({ callbackUrl: "/" });
    } catch {
      toast.error("Failed to delete account");
    }
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="max-w-4xl mx-auto my-16 px-4"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2 mb-4 text-sm font-medium text-muted-foreground hover:text-[#ea8813ff]"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <h1 className="text-3xl font-semibold mb-8">Profile</h1>

        {/* ================= ACCOUNT ================= */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Account Information</CardTitle>
          </CardHeader>

          <CardContent className="flex gap-6 max-md:flex-col">
            <div className="relative w-28 h-28 shrink-0 group">
              <Image
                src={user.image || "/profile_pic1.jpg"}
                alt="Profile"
                fill
                className="rounded-full object-cover"
              />

              <button
                onClick={handleAvatarClick}
                className="absolute inset-0 flex items-center justify-center bg-black/40 text-white opacity-0 group-hover:opacity-100 rounded-full"
              >
                {imageUploading ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  <Camera size={18} />
                )}
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                hidden
                onChange={handleImageChange}
              />
            </div>

            <div className="flex-1 space-y-4 text-sm">
              <Input value={name} onChange={(e) => setName(e.target.value)} />
              <Button onClick={handleProfileUpdate}>Save Changes</Button>
            </div>
          </CardContent>
        </Card>

        {/* ================= PASSWORD ================= */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lock size={18} />
              {hasPassword ? "Change Password" : "Set Your Password"}
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-4 max-w-sm">
            {hasPassword && (
              <Input
                type="password"
                placeholder="Current password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
              />
            )}

            <Input
              type="password"
              placeholder="New password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />

            <Input
              type="password"
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />

            <Button onClick={handlePasswordSubmit}>
              {hasPassword ? "Update Password" : "Set Password"}
            </Button>
          </CardContent>
        </Card>

        {/* ================= STORE ================= */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Store size={18} /> Store Status
            </CardTitle>
          </CardHeader>

          <CardContent>
            {user.store ? (
              <Button onClick={() => router.push("/store")}>
                Go to Store Dashboard
              </Button>
            ) : (
              <Button onClick={() => router.push("/create-store")}>
                Apply for Store
              </Button>
            )}
          </CardContent>
        </Card>

        {/* ================= DANGER ================= */}
        <Card className="border-red-500/40">
          <CardHeader>
            <CardTitle className="text-red-600">Danger Zone</CardTitle>
          </CardHeader>

          <CardContent>
            <Separator className="mb-4" />
            <Button
              variant="destructive"
              className="flex items-center gap-2"
              onClick={handleDeleteAccount}
            >
              <Trash2 size={16} />
              Delete Account
            </Button>
          </CardContent>
        </Card>
      </motion.div>

      {/* ================= CROP MODAL ================= */}
      {cropImage && (
        <AvatarCropper
          image={cropImage}
          onCancel={() => setCropImage(null)}
          onSave={handleCroppedUpload}
        />
      )}
    </>
  );
}
