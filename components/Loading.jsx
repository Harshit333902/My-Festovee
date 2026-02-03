// 'use client'

// const Loading = () => {

//     return (
//         <div className='flex items-center justify-center h-screen'>
//             <div className='w-11 h-11 rounded-full border-3 border-gray-300 border-t-orange-500 animate-spin'></div>
//         </div>
//     )
// }

// export default Loading

"use client";

const Loading = () => {
  return (
    <div className="fixed inset-0 z-9999 flex items-center justify-center bg-black/30 backdrop-blur-sm">
      <div className="w-11 h-11 rounded-full border-4 border-gray-300 border-t-orange-500 animate-spin" />
    </div>
  );
};

export default Loading;
