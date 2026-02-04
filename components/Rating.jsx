import { Star } from "lucide-react";
import React from "react";

const Rating = ({ value = 4 }) => {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={`
            shrink-0 size-4 fill-current
            ${value > i ? "text-yellow-400" : "text-muted-foreground"}
          `}
        />
      ))}
    </div>
  );
};

export default Rating;
