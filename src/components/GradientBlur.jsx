// Rotated, blurred gradient bars drifting behind content for depth and color.
const GradientBlur = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-20 pointer-events-none overflow-hidden"
    >
      <div className="absolute -top-[30rem] -right-[20rem] flex gap-[8rem] rotate-[-20deg] skew-x-[-30deg] blur-[5rem] opacity-50 dark:opacity-40">
        <div className="w-[10rem] h-[26rem] bg-gradient-to-b from-fuchsia-300 to-purple-500 dark:from-fuchsia-200 dark:to-purple-400 rounded-full" />
        <div className="w-[10rem] h-[26rem] bg-gradient-to-b from-cyan-200 to-cyan-500 dark:from-cyan-100 dark:to-cyan-400 rounded-full" />
        <div className="w-[10rem] h-[26rem] bg-gradient-to-b from-pink-300 to-rose-500 dark:from-pink-200 dark:to-rose-400 rounded-full" />
      </div>
      <div className="absolute top-[30rem] -left-[25rem] flex gap-[8rem] rotate-[20deg] skew-x-[-30deg] blur-[5rem] opacity-30 dark:opacity-25">
        <div className="w-[8rem] h-[22rem] bg-gradient-to-b from-violet-300 to-indigo-500 rounded-full" />
        <div className="w-[8rem] h-[22rem] bg-gradient-to-b from-cyan-200 to-blue-500 rounded-full" />
      </div>
    </div>
  );
};

export default GradientBlur;
