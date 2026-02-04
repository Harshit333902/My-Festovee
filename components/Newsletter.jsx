import React from "react";
import Title from "./Title";

const Newsletter = () => {
  return (
    <div className="flex flex-col items-center mx-4 my-36">
      <Title
        title={
          <>
            <span className="dark:text-[#FBF9F7]">Join</span> <span className="text-[#ea8813ff]">Newsletter</span>
          </>
        }
        description="Subscribe to get exclusive deals, new arrivals, and insider updates delivered straight to your inbox every week."
        visibleButton={false}
      />

      <div
        className="
          flex w-full max-w-xl my-10 p-1 rounded-full text-sm
          bg-slate-100 border-2 border-white ring ring-slate-200
          dark:bg-background dark:border-border/60 dark:ring-ring/30
        "
      >
        <input
          className="
            flex-1 pl-5 bg-transparent outline-none
            text-slate-900 placeholder:text-slate-400
            dark:text-foreground dark:placeholder:text-muted-foreground
          "
          type="text"
          placeholder="Enter your email address"
        />

        <button
          className="
            font-medium rounded-full px-7 py-3
            bg-brand-accent text-primary-foreground
            transition
            hover:bg-[#d97706]
            hover:scale-103 active:scale-95
          "
        >
          Get Updates
        </button>
      </div>
    </div>
  );
};

export default Newsletter;
