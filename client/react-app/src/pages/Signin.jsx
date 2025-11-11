import { useState } from "react";
import { Link, useNavigate } from "react-router";
import axios from "axios";

const Signin = () => {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/register-user/",
        formData
      );
      localStorage.setItem("access", response.data.access);
      localStorage.setItem("refresh", response.data.refresh);
      navigate("/");
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || "Something went wrong");
    }
  };

  return (
    <>
      <div className="bg-gray-50">
        <div className="min-h-screen flex flex-col items-center justify-center py-6 px-4">
          <div className="max-w-[480px] w-full">
            <div className="p-6 sm:p-8 rounded-2xl bg-white border border-gray-200 shadow-sm">
              <h1 className="text-slate-900 text-center text-3xl font-semibold">
                Create an account
              </h1>
              <form onSubmit={handleSubmit} className="mt-12 space-y-6">
                {error && (
                  <div className="bg-red-100 text-red-600 p-2 rounded text-sm text-center">
                    {error}
                  </div>
                )}
                <div className="space-y-6">
                  <div>
                    <label className="text-slate-900 text-sm mb-2 block">
                      Name
                    </label>
                    <input
                      name="name"
                      type="text"
                      onChange={handleChange}
                      value={formData.name}
                      className="w-full text-slate-900 text-sm border border-slate-300 px-4 py-3 pr-8 rounded-md outline-blue-600"
                      placeholder="Enter name"
                    />
                  </div>
                  <div>
                    <label className="text-slate-900 text-sm mb-2 block">
                      Email
                    </label>
                    <input
                      name="email"
                      type="email"
                      onChange={handleChange}
                      value={formData.email}
                      className="w-full text-slate-900 text-sm border border-slate-300 px-4 py-3 pr-8 rounded-md outline-blue-600"
                      placeholder="Enter email"
                    />
                  </div>
                  <div>
                    <label className="text-slate-900 text-sm mb-2 block">
                      Password
                    </label>
                    <input
                      name="password"
                      type="password"
                      onChange={handleChange}
                      value={formData.password}
                      className="w-full text-slate-900 text-sm border border-slate-300 px-4 py-3 pr-8 rounded-md outline-blue-600"
                      placeholder="Enter password"
                    />
                  </div>
                  <div className="flex items-center">
                    <input
                      id="remember-me"
                      name="remember-me"
                      type="checkbox"
                      className="h-4 w-4 shrink-0 border-gray-300 rounded"
                    />
                    <label
                      htmlFor="remember-me"
                      className="ml-3 block text-sm text-slate-600"
                    >
                      I accept the{" "}
                      <a
                        href="javascript:void(0);"
                        className="text-blue-600 font-semibold hover:underline ml-1"
                      >
                        Terms and Conditions
                      </a>
                    </label>
                  </div>
                </div>

                <div className="mt-6">
                  <button
                    type="submit"
                    className="w-full py-2 px-4 text-[15px] font-medium tracking-wide rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none cursor-pointer"
                  >
                    Register
                  </button>
                </div>
                <p className="text-slate-900 text-sm !mt-6 text-center">
                  Already have an account?{" "}
                  <Link
                    to="/Login"
                    className="text-blue-600 hover:underline ml-1 whitespace-nowrap font-semibold"
                  >
                    Login here
                  </Link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Signin;
