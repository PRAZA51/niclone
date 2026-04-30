import { Link } from "react-router-dom";

function SignUp() {
  return (
    <section className="mx-auto flex max-w-xl flex-col px-5 py-12 sm:px-8">
      <img
        src="/temp/Thinkart Light cut.png"
        alt="Nike"
        className="mx-auto h-10 w-auto"
      />
      <div className="mt-8 border border-neutral-200 p-6 sm:p-8">
        <h1 className="text-3xl font-black text-neutral-950">
          Create your Nike account
        </h1>
        <p className="mt-3 text-neutral-600">
          Join Nike for personalised picks, faster checkout and access to the
          latest launches.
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
            className=" w-full rounded-full bg-blue-800 px-6 py-3 text-sm font-bold text-white hover:bg-blue-600"
          >
            Send OTP
          </button>
        </form>

        <p className="mt-6 text-sm leading-6 text-neutral-500">
          By joining, you agree to Nike&apos;s Terms & Conditions and Privacy
          Policy.
        </p>
        <p className="mt-4 text-sm text-neutral-600">
          Already a member?{" "}
          <Link to="/login" className="font-bold underline underline-offset-4">
            Sign in
          </Link>
        </p>
      </div>
    </section>
  );
}

export default SignUp;
