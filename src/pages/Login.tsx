import { useState } from "react";
import LoginRight from "../assets/LoginRight.png"

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ email, password });
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">

      {/* LEFT SECTION */}
      <div className="w-full md:w-[40%] relative bg-gradient-to-br from-purple-600 via-indigo-600 to-purple-400 flex items-center justify-center py-10 md:py-0">

        <div className="text-white text-center px-6 md:px-10">

          {/* Image */}
          <div className="mb-6 flex justify-center border-r-0">
            <img
              src={LoginRight}
              alt="design"
              className="w-[200px] md:w-[300px]  shadow-2xl"
            />
          </div>

          <h1 className="text-2xl md:text-3xl font-bold mb-3 ">
            Master Your Craft
          </h1>

          <p className="text-sm text-white/80 leading-relaxed max-w-[260px] mx-auto">
            Join the elite community of trainers driving educational excellence.
          </p>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="w-full md:w-[60%] flex items-center justify-center bg-[#efe9ff] py-10 md:py-0">

        <div className="w-full max-w-[490px] px-6 md:px-0">

          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            Welcome back
          </h2>

          <p className="text-sm text-gray-600 mt-2">
            Login to your trainer account to manage your students.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">

            {/* EMAIL */}
            <div>
              <label className="text-sm text-gray-700 font-semibold">Email address</label>
              <div className="mt-1 flex items-center border rounded-lg bg-white px-3">
                <span className="text-gray-400">📧</span>
                <input
                  type="email"
                  className="w-full p-2 outline-none bg-transparent"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <div className="flex justify-between items-center">
                <label className="text-sm text-gray-700 font-semibold">Password</label>
                <a href="#" className="text-sm text-indigo-600 hover:underline font-semibold">
                  Forgot password?
                </a>
              </div>

              <div className="mt-1 flex items-center border rounded-lg bg-white px-3">
                <span className="text-gray-400">🔒</span>
                <input
                  type="password"
                  className="w-full p-2 outline-none bg-transparent"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-medium transition"
            >
              Login →
            </button>

            {/* DIVIDER */}
            <div className="flex items-center gap-2">
              <div className="h-px bg-gray-300 flex-1" />
              <span className="text-xs text-gray-500">or</span>
              <div className="h-px bg-gray-300 flex-1" />
            </div>

            {/* GOOGLE BUTTON */}
            <button
              type="button"
              className="w-full font-semibold border bg-white py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-50"
            >
              <img
                src="https://www.svgrepo.com/show/355037/google.svg"
                className="w-5"
                alt="google"
              />
              Continue with Google
            </button>

            <p className="text-center text-sm text-gray-600 mt-4">
              New to BravIQ?{" "}
             <button type="button" className="text-indigo-600 font-medium">
                Create an account
              </button>
            </p>

          </form>
        </div>
      </div>
    </div>
  );
}