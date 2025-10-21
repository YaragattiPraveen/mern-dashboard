import { useEffect, useState, lazy, Suspense, useRef } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import type { AuthModalProps } from "../Typescript/TypescriptTypes";
import { loginFields, registerFields } from "../Data/Contants";
import { useTheme } from "../../Context/ThemeContext";

const InputField = lazy(() => import("./InputField"));

export default function LoginRegisterModal({
  isOpen,
  onClose,
  setCurrentPage,
}: AuthModalProps) {
  const { setIsLoggedIn, setUser } = useTheme();
  const modalRef = useRef<HTMLDivElement>(null);
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState<{ [key: string]: boolean }>(
    {}
  );
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setError,
    clearErrors,
    watch,
  } = useForm();

  const watchPassword = watch("password");
  const watchConfirmPassword = watch("confirmPassword");

  // Trap focus inside modal & set initial focus
  useEffect(() => {
    if (isOpen && modalRef.current) {
      const focusable = modalRef.current.querySelector<HTMLElement>(
        "input, button, select, textarea"
      );
      focusable?.focus();
    }
  }, [isOpen]);

  // Password match validation
  useEffect(() => {
    if (!isLogin && watchConfirmPassword) {
      if (watchConfirmPassword !== watchPassword) {
        setError("confirmPassword", { message: "Passwords do not match" });
        toast.error("Passwords do not match");
      } else {
        clearErrors("confirmPassword");
      }
    }
  }, [watchPassword, watchConfirmPassword, isLogin, setError, clearErrors]);

  const onSubmit = async (data: any) => {
    setLoading(true);
    try {
      const endpoint = isLogin
        ? "/api/v1/users/login"
        : "/api/v1/users/register";
      let body: any;
      let headers: any = {};

      if (isLogin) {
        body = JSON.stringify(data);
        headers["Content-Type"] = "application/json";
      } else {
        body = new FormData();
        Object.keys(data).forEach((key) => {
          if (key === "profileImg" && data[key]?.[0]) {
            body.append(key, data[key][0]);
          } else {
            body.append(key, data[key]);
          }
        });
      }

      const res = await fetch(`http://localhost:8000${endpoint}`, {
        method: "POST",
        credentials: "include",
        body,
        ...(isLogin && { headers }),
      });

      const result = await res.json();

      if (!result.success) {
        toast.error(result.message || "Something went wrong!");
        result.errors?.forEach((err: any) =>
          setError(err.field, { message: err.message })
        );
        setLoading(false);
        return;
      }

      if (isLogin) {
        setIsLoggedIn(true);
        setUser(result.data.user);
        localStorage.setItem("user", JSON.stringify(result.data.user));
        toast.success("Logged in successfully!");
        setCurrentPage(0);
        reset();
        onClose();
      } else {
        toast.success("Registered successfully! Please login.");
        setIsLogin(true);
        reset();
      }
    } catch (err) {
      console.error("Auth Error:", err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  const fields = isLogin ? loginFields : registerFields;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      aria-describedby="auth-modal-desc"
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
    >
      <div
        ref={modalRef}
        className="bg-white rounded-2xl shadow-xl p-8 w-[400px] relative"
      >
        <h2 id="auth-modal-title" className="sr-only">
          {isLogin ? "Login" : "Register"} Form
        </h2>

        <button
          className="absolute top-4 right-4 bg-slate-600 rounded-full h-6 w-6 font-extrabold text-base text-white hover:text-gray-700 focus:outline focus:outline-2 focus:outline-blue-500"
          onClick={onClose}
          aria-label="Close Modal"
        >
          ✕
        </button>

        <div className="flex justify-center items-center mb-6">
          <img
            loading="lazy"
            src="https://img.freepik.com/premium-vector/smoke-steam-icon-logo-illustration-isolated-white-background-aroma-vaporize-icons-smells-vector-line-icon-hot-aroma-stink-cooking-steam-symbols-smelling-vapor_10135-1447.jpg"
            alt="Smoke Logo"
            className="w-36 h-36 mr-2"
          />
        </div>

        <p id="auth-modal-desc" className="sr-only">
          Fill in the form below to{" "}
          {isLogin ? "login to your account" : "register a new account"}.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Suspense fallback={<p className="text-center">Loading form...</p>}>
            {fields.map((field) => (
              <InputField
                key={field.name}
                field={field}
                register={register}
                errors={errors}
                clearErrors={clearErrors}
                setShowPassword={setShowPassword}
                showPassword={showPassword}
              />
            ))}
          </Suspense>

          {isLogin && (
            <p className="text-sm text-right text-gray-500 hover:text-gray-700 cursor-pointer">
              Forgot your password?
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className={`w-full bg-gray-800 text-white py-2 rounded-md transition ${
              loading ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-900"
            }`}
          >
            {loading ? "Please wait..." : isLogin ? "Login" : "Register"}
          </button>
        </form>

        <div className="text-center mt-4">
          <p className="text-gray-600 text-sm">
            {isLogin ? "Don’t have an account?" : "Already have an account?"}{" "}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-gray-800 font-semibold hover:underline focus:outline focus:outline-2 focus:outline-blue-500"
            >
              {isLogin ? "Register" : "Login"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
