import { Link } from "react-router-dom";

function Login() {
  return (
    <section className="mx-auto flex max-w-xl flex-col px-5 py-12 sm:px-8">
      <img
        src="/temp/Thinkart Light cut.png"
        alt="Nike"
        className="mx-auto h-10 w-auto"
      />
      <div className="mt-8 border border-neutral-200 p-6 sm:p-8">
        <h1 className="text-3xl font-black text-neutral-950">
          Sign in to your account
        </h1>
        <p className="mt-3 text-neutral-600">
          Get personalised picks, faster checkout and simple order support.
        </p>

        <form className="mt-8 space-y-4">
          <label className="block">
            <span className="text-sm font-bold text-neutral-800">
              Mobile number or email
            </span>
            <input
              type="text"
              placeholder="Enter mobile number or email"
              className="mt-2 w-full border border-neutral-300 px-4 py-3 text-neutral-950 outline-none focus:border-neutral-950"
            />
          </label>
          <button
            type="button"
            className="w-full rounded-full bg-blue-800 px-6 py-3 text-sm font-bold text-white hover:bg-blue-600"
          >
            Get OTP
          </button>
        </form>

        <p className="mt-6 text-sm leading-6 text-neutral-500">
          By continuing, you agree to Nike&apos;s Terms & Conditions and Privacy
          Policy.
        </p>
        <p className="mt-4 text-sm text-neutral-600">
          New to Nike?{" "}
          <Link to="/signup" className="font-bold underline underline-offset-4">
            Join us
          </Link>
        </p>
      </div>
    </section>
  );
}

export default Login;
