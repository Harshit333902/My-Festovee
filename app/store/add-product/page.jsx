"use client";
import { assets } from "@/assets/assets";
import { useAuth } from "@clerk/nextjs";
import axios from "axios";
import Image from "next/image";
import { useState } from "react";
import { toast } from "react-hot-toast";

export default function StoreAddProduct() {
  const categories = [
    "Electronics",
    "Clothing",
    "Home & Kitchen",
    "Beauty & Health",
    "Toys & Games",
    "Sports & Outdoors",
    "Books & Media",
    "Food & Drink",
    "Hobbies & Crafts",
    "Others",
  ];

  const [images, setImages] = useState({ 1: null, 2: null, 3: null, 4: null });
  const [productInfo, setProductInfo] = useState({
    name: "",
    description: "",
    mrp: 0,
    price: 0,
    category: "",
  });
  const [loading, setLoading] = useState(false);
  const [aiUsed, setAiUsed] = useState(false);

  const { getToken } = useAuth();

  const onChangeHandler = (e) => {
    setProductInfo({ ...productInfo, [e.target.name]: e.target.value });
  };

  const handleImageUpload = async (key, file) => {
    setImages((prev) => ({ ...prev, [key]: file }));

    if (key === "1" && file && !aiUsed) {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onloadend = async () => {
        const base64String = reader.result.split(",")[1];
        const mimeType = file.type;
        const token = await getToken();

        try {
          await toast.promise(
            axios.post(
              "/api/store/ai",
              { base64Image: base64String, mimeType },
              { headers: { Authorization: `Bearer ${token}` } },
            ),
            {
              loading: "Analyzing image with AI...",
              success: (res) => {
                const data = res.data;
                if (data.name && data.description) {
                  setProductInfo((prev) => ({
                    ...prev,
                    name: data.name,
                    description: data.description,
                  }));
                  setAiUsed(true);
                  return "AI filled product info 🎉";
                }
                return "AI could not analyze the image";
              },
              error: (err) =>
                err?.response?.data?.error || "AI analysis failed",
            },
          );
        } catch {}
      };
    }
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    if (!Object.values(images).some(Boolean)) {
      return toast.error("Please upload at least one image");
    }

    try {
      setLoading(true);

      const formData = new FormData();
      Object.entries(productInfo).forEach(([k, v]) => formData.append(k, v));

      Object.values(images).forEach(
        (img) => img && formData.append("images", img),
      );

      const token = await getToken();
      const { data } = await axios.post("/api/store/product", formData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      toast.success(data.message);

      setProductInfo({
        name: "",
        description: "",
        mrp: 0,
        price: 0,
        category: "",
      });
      setImages({ 1: null, 2: null, 3: null, 4: null });
      setAiUsed(false);
    } catch (error) {
      toast.error(error?.response?.data?.error || error.message);
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full max-w-sm rounded-md border border-slate-200 dark:border-border bg-background dark:bg-muted/40 px-4 py-2 text-sm text-foreground outline-none focus:ring-2 focus:ring-[#ea8813ff]/30";

  return (
    <form
      onSubmit={(e) =>
        toast.promise(onSubmitHandler(e), { loading: "Adding Product..." })
      }
      className="mb-28 text-slate-500 dark:text-muted-foreground"
    >
      <h1 className="text-2xl text-slate-800 dark:text-foreground">
        Add New <span className="font-medium">Products</span>
      </h1>

      <p className="mt-7">Product Images</p>

      <div className="flex gap-3 mt-4">
        {Object.keys(images).map((key) => (
          <label key={key} htmlFor={`images${key}`}>
            <Image
              width={300}
              height={300}
              className="
                h-15 w-auto
                rounded
                border border-slate-200 dark:border-border
                bg-background dark:bg-muted/40
                cursor-pointer
              "
              src={
                images[key]
                  ? URL.createObjectURL(images[key])
                  : assets.upload_area
              }
              alt=""
            />
            <input
              type="file"
              accept="image/*"
              id={`images${key}`}
              onChange={(e) => handleImageUpload(key, e.target.files[0])}
              hidden
            />
          </label>
        ))}
      </div>

      <label className="flex flex-col gap-2 my-6">
        Name
        <input
          name="name"
          value={productInfo.name}
          onChange={onChangeHandler}
          placeholder="Enter product name"
          className={inputClass}
          required
        />
      </label>

      <label className="flex flex-col gap-2 my-6">
        Description
        <textarea
          name="description"
          value={productInfo.description}
          onChange={onChangeHandler}
          rows={5}
          placeholder="Enter product description"
          className={`${inputClass} resize-none`}
          required
        />
      </label>

      <div className="flex gap-5">
        <label className="flex flex-col gap-2">
          Actual Price ($)
          <input
            type="number"
            name="mrp"
            value={productInfo.mrp}
            onChange={onChangeHandler}
            className={inputClass}
            required
          />
        </label>

        <label className="flex flex-col gap-2">
          Offer Price ($)
          <input
            type="number"
            name="price"
            value={productInfo.price}
            onChange={onChangeHandler}
            className={inputClass}
            required
          />
        </label>
      </div>

      <select
        value={productInfo.category}
        onChange={(e) =>
          setProductInfo({ ...productInfo, category: e.target.value })
        }
        className={`${inputClass} my-6`}
        required
      >
        <option value="">Select a category</option>
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <button
        disabled={loading}
        className="
          mt-8 ml-4 px-5 py-1 rounded
          bg-foreground text-background
          hover:bg-[#d97706]
          transition active:scale-95
          disabled:opacity-60
        "
      >
        Add Product
      </button>
    </form>
  );
}
