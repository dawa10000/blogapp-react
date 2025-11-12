
const Newsletter = () => {
  return (
    <div className="flex flex-col gap-5 border rounded-xl border-gray-300 h-fit p-6 text-center">
      <h1 className="font-bold text-2xl">Newsletter</h1>
      <div className="w-16 h-1 bg-dot rounded-full" />
      <h1 className="font-bold text-sm ">Join 70,000 Subscribers!</h1>
      <p className="flex align-center justify-center border border-gray-300 rounded-full w-min-172 h-12">
        <input type="email" placeholder="Email address..." />
      </p>
      <button className="w-min-172 h-12 bg-[#FF6777] rounded-full text-white">
        Sign Up
      </button>
      <p className="text-gray-400">
        By signing up, you agree to our <span className="text-dot">Privacy Policy</span>
      </p>
    </div>
  );
}

export default Newsletter
