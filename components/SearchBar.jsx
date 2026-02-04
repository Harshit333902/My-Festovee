// "use client";
// import { Search, Loader2, X } from "lucide-react";
// import { useEffect, useState } from "react";
// import axios from "axios";
// import { useRouter } from "next/navigation";

// export default function SearchBar() {
//   const [query, setQuery] = useState("");
//   const [suggestions, setSuggestions] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [open, setOpen] = useState(false);
//   const router = useRouter();

//   useEffect(() => {
//     if (query.length < 2) {
//       setSuggestions([]);
//       setOpen(false);
//       setLoading(false);
//       return;
//     }

//     setLoading(true);
//     setOpen(true);

//     const t = setTimeout(async () => {
//       try {
//         const { data } = await axios.get(
//           `/api/search/suggest?q=${encodeURIComponent(query)}`,
//         );
//         setSuggestions(data.suggestions || []);
//       } catch {
//         setSuggestions([]);
//       } finally {
//         setLoading(false);
//       }
//     }, 250);

//     return () => clearTimeout(t);
//   }, [query]);

//   const submit = (value) => {
//     if (!value) return;
//     setOpen(false);
//     setSuggestions([]);
//     router.push(`/shop?search=${encodeURIComponent(value)}`);
//   };

//   const clearSearch = () => {
//     setQuery("");
//     setSuggestions([]);
//     setOpen(false);
//     router.push("/shop");
//   };

//   return (
//     <div className="relative w-full max-w-md">
//       <form
//         onSubmit={(e) => {
//           e.preventDefault();
//           submit(query);
//         }}
//         className="flex items-center gap-5 px-4 py-3 rounded-full border border-slate-300 bg-background
//                    focus-within:border-orange-500 focus-within:ring-2 focus-within:ring-orange-100 transition"
//       >
//         <Search size={18} className="text-orange-600" />

//         <input
//           value={query}
//           onChange={(e) => setQuery(e.target.value)}
//           onFocus={() => query.length >= 2 && setOpen(true)}
//           onBlur={() => setTimeout(() => setOpen(false), 150)}
//           placeholder="Search products, brands, categories"
//           className="w-full bg-transparent outline-none text-sm"
//         />

//         {query && !loading && (
//           <X
//             size={16}
//             className="cursor-pointer text-slate-400 hover:text-muted-foreground"
//             onClick={clearSearch}
//           />
//         )}

//         {loading && (
//           <Loader2 size={16} className="animate-spin text-slate-400" />
//         )}
//       </form>

//       {open && suggestions.length > 0 && (
//         <div className="absolute z-50 mt-2 w-full rounded-2xl bg-background shadow-xl border overflow-hidden">
//           {suggestions.map((s, i) => (
//             <div
//               key={i}
//               onMouseDown={() => submit(s.value)}
//               className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-slate-50 transition text-sm"
//             >
//               {s.type === "category" ? (
//                 <Tag size={14} className="text-slate-400" />
//               ) : (
//                 <Search size={14} className="text-slate-400" />
//               )}
//               <span className="text-slate-700">{s.value}</span>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

"use client";
import { Search, Loader2, X, Tag } from "lucide-react";
import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (query.length < 2) {
      setSuggestions([]);
      setOpen(false);
      setLoading(false);
      return;
    }

    setLoading(true);
    setOpen(true);

    const t = setTimeout(async () => {
      try {
        const { data } = await axios.get(
          `/api/search/suggest?q=${encodeURIComponent(query)}`,
        );
        setSuggestions(data.suggestions || []);
      } catch {
        setSuggestions([]);
      } finally {
        setLoading(false);
      }
    }, 250);

    return () => clearTimeout(t);
  }, [query]);

  const submit = (value) => {
    if (!value) return;
    setOpen(false);
    setSuggestions([]);
    router.push(`/shop?search=${encodeURIComponent(value)}`);
  };

  const clearSearch = () => {
    setQuery("");
    setSuggestions([]);
    setOpen(false);
    router.push("/shop");
  };

  return (
    <div className="relative w-full max-w-md">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit(query);
        }}
        className="
          flex items-center gap-5 px-4 py-3 rounded-full
          border border-slate-300
          bg-[#FBF9F7]
          focus-within:border-[#ea8813ff]
          focus-within:ring-2 focus-within:ring-orange-200/50
          transition
          dark:bg-background dark:border-border/60
        "
      >
        <Search size={18} className="text-[#ea8813ff]" />

        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query.length >= 2 && setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          placeholder="Search products, brands, categories"
          className="
            w-full bg-transparent outline-none text-sm
            text-[#363737]
            placeholder:text-slate-400
            dark:text-foreground dark:placeholder:text-muted-foreground
          "
        />

        {query && !loading && (
          <X
            size={16}
            className="
              cursor-pointer
              text-slate-400
              hover:text-[#d97706]
            "
            onClick={clearSearch}
          />
        )}

        {loading && (
          <Loader2 size={16} className="animate-spin text-slate-400" />
        )}
      </form>

      {open && suggestions.length > 0 && (
        <div
          className="
            absolute z-50 mt-2 w-full overflow-hidden rounded-2xl
            bg-[#FBF9F7]
            border border-slate-200
            shadow-xl
            dark:bg-card dark:border-border/60
          "
        >
          {suggestions.map((s, i) => (
            <div
              key={i}
              onMouseDown={() => submit(s.value)}
              className="
                flex items-center gap-3 px-4 py-3 cursor-pointer
                text-sm
                hover:bg-orange-50
                dark:hover:bg-primary/10
                transition
              "
            >
              {s.type === "category" ? (
                <Tag size={14} className="text-slate-400" />
              ) : (
                <Search size={14} className="text-slate-400" />
              )}
              <span className="text-[#363737] dark:text-foreground">
                {s.value}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
