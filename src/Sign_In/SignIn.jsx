import React from "react";
import { LuFolderKanban } from "react-icons/lu";
import { IoPerson } from "react-icons/io5";
import { FiCheckSquare } from "react-icons/fi";
import { useState } from "react";

function SignIn() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className=" flex items-center min-h-screen justify-center  ">
      <div className="container bg-gray-50 mx-auto py-4 px-4 border border-gray-300 rounded-2xl my-8  ">
        <div className="flex flex-col lg:flex-row -mr-4">
          {/*Left Side*/}
          <div className=" w-full lg:w-1/2 p-12 ">
            <div className="ml-20 mr-20 mt-5">
              <div>
                <h1 className="font-bold text-xl py-2">
                  {isLogin ?  "Create an Account":"Welcome Back" }
                </h1>
                <p className="text-sm text-gray-700 ">
                  Basic plan for personal use. Premium plans for terms and
                  businesses.
                </p>
              </div>
              <div className="justify-center items-center mt-15 ">
                <button className="flex  justify-center gap-2 w-full bg-black text-white font-semibold text-sm rounded-lg cursor-pointer py-1">
                  <img src="./google.png" alt="google" className="w-3 h-3 " />
                  Countinue with google
                </button>
                {/* Line*/}
                <div className="flex items-center my-4 gap-1  ">
                  <div className="flex-grow border-t border-gray-300"></div>
                  <span className="text-gray-400 text-sm">or</span>
                  <div className="flex-grow border-t border-gray-300"></div>
                </div>
                <button className="flex  justify-center gap-2 w-full border border-gray-400 font-semibold text-sm rounded-lg cursor-pointer py-1">
                  Countinue with Email
                </button>
                <div className="flex justify-center text-sm text-gray-400 font-semibold  py-3">
                  <p>
                    or <span className="hover:underline">Enterprise SSO</span>
                  </p>
                </div>
              </div>
              <p className="mt-30">
                <p className="text-gray-500 text-xs py-1">
                   {isLogin ? "Already have account ?" : "Don't have account ?"}
                  <span
                    onClick={() => setIsLogin(!isLogin)}>
                 <span className="font-semibold"> {isLogin ? "Login":"Sign Up"}</span>
                </span></p>

                <p className="text-xs text-gray-500">
                  By continuing,you agree to our{" "}
                  <span className="font-semibold">Terms</span> and{" "}
                  <span className="font-semibold">Privacy </span>policy.
                </p>
              </p>
            </div>
          </div>
          {/*Right Side*/}{" "}
          <div className=" w-full lg:w-1/2 p-8 pt-5 rounded-s-2xl bg-gray-100  border-gray-300 border-2 ">
            <div className="flex mb-4 mt-4 ">
              <img src="./top.png" alt="" className="w-25 h-10" />
              <img src="./month.png" alt="" className="w-40 h-20 -mt-5 " />
            </div>
            <div
              className="mb-8 rounded-2xl bg-gray-200 h-80 w-full  lg-w-148  outline-2 outline-offset-6  outline-gray-300 border-gray-800 bg-cover bg-center"
              style={{ backgroundImage: "url('./placeholder-1.png')" }}
            ></div>
            <div className="flex text-xs gap-3 mt-9">
              <div>
                <div><LuFolderKanban className="mb-1"/></div>

                <p className="font-bold ">Oraganize your workspace</p>
                <p className="text-gray-700 mt-1">Keep all your work organised in one centralized dashboard</p>
              </div>
              <div>
                <div><FiCheckSquare className="mb-1"/></div>
                <p className="font-bold">Track tasks and deadlines</p>
                <p className="text-gray-700 mt-1">
                  Set priorities and monitor progress across all your projects
                </p>
              </div>
              <div>
                <div><IoPerson className="mb-1"/></div>
                <p className="font-semibold">Collaborate with your team</p>
                <p className="text-gray-700 mt-1">
                  Share documents and comunicate with teammates at real time
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignIn;
