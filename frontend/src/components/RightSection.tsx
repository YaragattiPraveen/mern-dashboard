import { useTheme } from "../Context/ThemeContext";
import { categories } from "./Data/Contants";
import RightStat from "./RightStat";

const RightSection = () => {
  const { theme } = useTheme();
  return (
    <div className="w-full h-full lg:basis-[360px] lg:max-w-[360px] lg:flex-none shrink-0">
      <aside
        className={`rounded-tr-3xl p-4 md:p-12 rounded-br-3xl h-full ${
          theme === "light" ? " text-black" : " text-slate-200"
        }   w-full lg:sticky lg:top-6`}
      >
        <h3
          className={`${
            theme === "light" ? " text-white" : " text-black"
          } text-lg font-semibold tracking-wide`}
        >
          Where your money go?
        </h3>

        <div className="mt-6 space-y-5">
          {categories.map((c) => (
            <RightStat key={c.name} {...c} />
          ))}
        </div>

        <div
          className={`mt-8 rounded-2xl ${
            theme === "light" ? " text-black" : " text-slate-200"
          }  p-6`}
        >
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-xl bg-indigo-100 grid place-items-center text-indigo-600 font-bold">
              💳
            </div>
            <div className="h-12 w-12 rounded-xl bg-sky-100 grid place-items-center text-sky-600 font-bold">
              📦
            </div>
            <div className="ml-auto h-12 w-12 rounded-full bg-teal-100 grid place-items-center text-teal-600">
              🌿
            </div>
          </div>
          <div
            className={`mt-4 ${
              theme === "light" ? " text-white" : " text-black"
            } font-semibold`}
          >
            Save more money
          </div>
          <p className="mt-2 text-sm text-slate-600 leading-6">
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim.
          </p>
          <button className="mt-4 w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800">
            VIEW TIPS
          </button>
        </div>
      </aside>
    </div>
  );
};

export default RightSection;
