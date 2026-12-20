
"use client";

import { useState } from "react";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
   const [accessKey, setAccesskey] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  
const handleLogin = async (e) => {
  e.preventDefault();

  try {
  

    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
        accessKey,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.message);
      return;
    }

    

    window.location.href = "/admin/dashboard";

  } catch (error) {
    console.log(error);
    alert("Something went wrong");

  }
};


  return (
    <main className="min-h-screen bg-warm-ivory flex items-center justify-center p-4 md:p-8">

      <div className="w-full max-w-6xl min-h-[650px] bg-pure-white grid grid-cols-1 md:grid-cols-2 shadow-xl overflow-hidden">

        {/* LEFT SIDE - IMAGE */}

        <div className="relative hidden md:block">

          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200"
            alt="Elegant interior design"
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-charcoal/50" />

          <div className="relative z-10 h-full flex flex-col justify-between p-12 text-pure-white">

            <div>
              <h1 className="text-3xl tracking-[0.3em] font-semibold">
                FORMA<span className="text-bronze">.</span>
              </h1>
              <p className="text-sm tracking-widest mt-2 text-white/70">
                INTERIOR DESIGN STUDIO
              </p>
            </div>

            <div className="max-w-sm">
              <p className="text-bronze uppercase tracking-[0.3em] text-xs mb-5">
                Design with purpose
              </p>

              <h2 className="text-4xl lg:text-5xl font-light leading-tight">
                Spaces that tell your story.
              </h2>

              <p className="text-white/70 mt-5 text-sm leading-7">
                Manage your projects, inquiries and creative
                vision from one place.
              </p>
            </div>

            <p className="text-xs text-white/50 tracking-widest">
              © 2026 FORMA STUDIO. ALL RIGHTS RESERVED.
            </p>

          </div>
        </div>

        {/* RIGHT SIDE - LOGIN FORM */}

        <div className="flex items-center justify-center px-6 py-14 md:px-12 lg:px-16">

          <div className="w-full max-w-md">

            {/* MOBILE LOGO */}

            <div className="md:hidden mb-12">
              <h1 className="text-3xl tracking-[0.3em] font-semibold text-charcoal">
                FORMA<span className="text-bronze">.</span>
              </h1>
              <p className="text-xs tracking-widest text-olive-green mt-2">
                INTERIOR DESIGN STUDIO
              </p>
            </div>

            <div className="mb-10">
              <p className="text-bronze uppercase text-xs tracking-[0.25em] mb-4">
                Administration
              </p>

              <h2 className="text-3xl md:text-4xl text-charcoal font-light">
                Welcome Back
              </h2>

              <p className="text-gray-500 text-sm mt-3">
                Sign in to access your administration panel.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">

              {/* EMAIL */}

              <div>
                <label className="block text-sm text-charcoal mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@forma.com"
                  required
                  className="w-full border border-sand-beige/70 bg-warm-ivory/40 px-4 py-4 text-sm text-charcoal outline-none focus:border-olive-green transition"
                />
              </div>

              {/* PASSWORD */}

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm text-charcoal">
                    Password
                  </label>
                </div>

                <div className="relative">

                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                    className="w-full border border-sand-beige/70 bg-warm-ivory/40 px-4 py-4 pr-16 text-sm text-charcoal outline-none focus:border-olive-green transition"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-olive-green hover:text-bronze"
                  >
                    {showPassword ? "HIDE" : "SHOW"}
                  </button>

                </div>
              </div>
               <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm text-charcoal">
                    Secret Access Key
                  </label>
                </div>

                <div className="relative">

                  <input
                    type={showPassword ? "text" : "password"}
                    value={accessKey}
                    onChange={(e) => setAccesskey(e.target.value)}
                    placeholder="Enter your Access key"
                    required
                    className="w-full border border-sand-beige/70 bg-warm-ivory/40 px-4 py-4 pr-16 text-sm text-charcoal outline-none focus:border-olive-green transition"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-olive-green hover:text-bronze"
                  >
                    {showPassword ? "HIDE" : "SHOW"}
                  </button>

                </div>
              </div>

              {/* LOGIN BUTTON */}

              <button
                type="submit"
                className="w-full bg-olive-green text-pure-white py-4 text-sm tracking-widest uppercase hover:bg-charcoal transition duration-300"
              >
                Sign In
              </button>

            </form>

            <div className="mt-12 pt-6 border-t border-sand-beige/40">
              <p className="text-xs text-center text-gray-400">
                Authorized personnel only.
              </p>
            </div>

          </div>
        </div>

      </div>
    </main>
  );
}
