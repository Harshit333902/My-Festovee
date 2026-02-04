"use client";

import { Star, XIcon } from "lucide-react";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "@clerk/nextjs";
import { useDispatch } from "react-redux";
import axios from "axios";
import { addRating } from "@/lib/features/rating/ratingSlice";

const RatingModal = ({ ratingModal, setRatingModal }) => {
  const { getToken } = useAuth();
  const dispatch = useDispatch();

  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");

  const handleSubmit = async () => {
    if (rating <= 0 || rating > 5) {
      return toast("Please select a rating");
    }
    if (review.length < 5) {
      return toast("Write a short review");
    }

    try {
      const token = await getToken();
      const { data } = await axios.post(
        "/api/rating",
        {
          productId: ratingModal.productId,
          orderId: ratingModal.orderId,
          rating,
          review,
        },
        { headers: { Authorization: `Bearer ${token}` } },
      );

      dispatch(addRating(data.rating));
      toast.success(data.message);
    } catch (error) {
      toast.error(error?.response?.data?.error || error.message);
    }

    setRatingModal(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div
        className="
          relative w-96 rounded-lg p-8
          bg-background dark:bg-muted/40
          border border-border
          shadow-xl
          text-foreground
        "
      >
        {/* Close */}
        <button
          onClick={() => setRatingModal(null)}
          className="absolute top-3 right-3 text-muted-foreground hover:text-foreground transition"
        >
          <XIcon size={20} />
        </button>

        <h2 className="text-xl font-medium mb-4 text-center">Rate Product</h2>

        {/* Stars */}
        <div className="flex items-center justify-center mb-4 gap-1">
          {Array.from({ length: 5 }, (_, i) => (
            <Star
              key={i}
              onClick={() => setRating(i + 1)}
              className={`
                size-8 cursor-pointer transition
                ${
                  rating > i
                    ? "text-yellow-400 fill-yellow-400"
                    : "text-muted-foreground"
                }
              `}
            />
          ))}
        </div>

        {/* Review */}
        <textarea
          className="
            w-full rounded-md p-2 mb-4 text-sm
            bg-background dark:bg-muted
            border border-border
            text-foreground
            placeholder:text-muted-foreground
            focus:outline-none
            focus:border-[#ea8813ff]
            focus:ring-2 focus:ring-orange-200/40
          "
          placeholder="Write your review (optional)"
          rows={4}
          value={review}
          onChange={(e) => setReview(e.target.value)}
        />

        {/* Submit */}
        <button
          onClick={() =>
            toast.promise(handleSubmit(), { loading: "Submitting..." })
          }
          className="
            w-full rounded-md py-2 font-medium
            bg-primary text-white
            hover:bg-[#d97706]
            active:bg-[#c2410c]
            transition
            active:scale-95
          "
        >
          Submit Rating
        </button>
      </div>
    </div>
  );
};

export default RatingModal;
