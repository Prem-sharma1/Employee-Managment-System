import { useState } from "react";

const Login = ({ handleLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const SubmitHandler = (e) => {
    e.preventDefault();
    handleLogin(email, password);
    setEmail("");
    setPassword("");
  };
  return (
    <div className="flex h-screen w-screen items-center justify-center ">
      <div className="border-2 rounded-xl border-emerald-600 p-20">
        <form
          onSubmit={(e) => {
            SubmitHandler(e);
          }}
          className="flex flex-col justify-center item-center "
        >
          <input
            value={email}
            onChange={(e) => {
              console.log(e.target.value);
              setEmail(e.target.value);
            }}
            required
            className="border-2 border-emerald-600 text-xl py-3 px-5 rounded-full outline-none placeholder:text-white"
            type="Email"
            placeholder="Enter your Email"
          />
          <input
            value={password}
            onChange={(e) => {
              console.log(e.target.value);
              setPassword(e.target.value);
            }}
            required
            type="password"
            placeholder="Enter the password"
            className="border-2 bg-transparent border-emerald-600 text-xl py-3 px-6 rounded-full outline-none placeholder:text-white mt-3"
          />
          <button className="border-2 bg-emerald-600 text-xl rounded-full outline-none py-2 px-6 placeholder:text-white mt-3 self-center">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};
export default Login;
