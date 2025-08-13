import React, { useContext, useState } from "react";
import AuthLayout from "../../Components/layouts/AuthLayout";
import { Link, useNavigate } from "react-router-dom";
import Input from "../../Components/Inputs/Input";
import { validateEmail } from "../../utils/helper";
import ProfilePhotoSelector from "../../Components/Inputs/ProfilePhotoSelector";
import { API_PATHS } from "../../utils/apiPaths";
import axiosInstance from "../../utils/axiosInstance";
import uploadImage from "../../utils/uploadImage";
import { UserContext } from "../../Context/userContext";

const SignUp = () => {
  const [profilePic, setprofilePic] = useState(null);
  const [fullName, setfullName] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [error, seterror] = useState(null);

  const { updateUser } = useContext(UserContext);
  const navigate = useNavigate();

  const HandleSignUp = async (e) => {
    e.preventDefault();

    let profileImageUrl = "";

    if (!fullName) {
      seterror("Please enter your full name");
      return;
    }
    if (!validateEmail(email)) {
      seterror("Please enter a valid email address.");
      return;
    }
    if (!password) {
      seterror("Please enter the password");
      return;
    }

    seterror("");

    try {
      if (profilePic) {
        const imgUploadRes = await uploadImage(profilePic);
        profileImageUrl = imgUploadRes.imageUrl || "";
      }

      const response = await axiosInstance.post(API_PATHS.AUTH.REGISTER, {
        fullName,
        email,
        password,
        profileImageUrl,
      });

      const { token, user } = response.data;

      if (token) {
        localStorage.setItem("token", token);
        updateUser(user);
        navigate("/dashboard");
      }
    } catch (error) {
      seterror(
        error.response?.data?.message ||
          "Something went wrong. Please try again later."
      );
    }
  };

  return (
    <AuthLayout>
      <div className="w-full max-w-xl mx-auto bg-[#F4EEFF] p-8 rounded-2xl shadow-md hover:shadow-lg border border-[#A6B1E1] transition-transform duration-300 hover:scale-[1.015] flex flex-col gap-6">
        <div className="space-y-1">
          <h3 className="text-3xl font-bold text-[#424874]">Create an Account</h3>
          <p className="text-sm text-[#424874]/70">
            Join us today by entering your details below.
          </p>
        </div>

        <form onSubmit={HandleSignUp} className="space-y-6 mt-4">
          <ProfilePhotoSelector image={profilePic} setImage={setprofilePic} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              value={fullName}
              onChange={({ target }) => setfullName(target.value)}
              label="Full Name"
              placeholder="Vansh"
              type="text"
            />
            <Input
              value={email}
              onChange={({ target }) => setemail(target.value)}
              label="Email Address"
              placeholder="vansh@example.com"
              type="text"
            />
          </div>

          <Input
            value={password}
            onChange={({ target }) => setpassword(target.value)}
            label="Password"
            placeholder="Min 8 characters"
            type="password"
          />

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button
            type="submit"
            className="w-full py-2 bg-[#856fe7] text-white rounded-lg font-semibold hover:bg-[#9381e7] transition-all duration-200"
          >
            Sign Up
          </button>

          <p className="text-sm text-[#424874] text-center">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-[#3755d9] font-semibold hover:underline"
            >
              Login
            </Link>
          </p>
        </form>
      </div>
    </AuthLayout>
  );
};

export default SignUp;
