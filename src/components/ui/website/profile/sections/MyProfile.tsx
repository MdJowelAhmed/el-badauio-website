"use client";
import Loading from "@/app/loading";
import { useGetUserProfileQuery } from "@/redux/apiSlices/authSlice";
import { useUpdateUserDetailsMutation } from "@/redux/apiSlices/userSlice";
import { toast } from "react-hot-toast";
import { useRef } from "react";

export default function MyProfile() {
  const formRef = useRef<HTMLFormElement | null>(null);

  const { data: getUserProfile, isLoading } = useGetUserProfileQuery(undefined);
  const [updateUserDetails, { isLoading: isUpdating }] =
    useUpdateUserDetailsMutation();

  if (isLoading)
    return (
      <div>
        <Loading />
      </div>
    );

  const userDetails = getUserProfile?.data || {};
  console.log(userDetails);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.delete("email");

    updateUserDetails(formData)
      .unwrap()
      .then((res: any) => {
        const msg = res?.message || "Profile updated successfully";
        toast.success(msg);
      })
      .catch((err: any) => {
        const msg = err?.data?.message || "Failed to update profile";
        toast.error(msg);
      });
  };

  const baseInput =
    "w-full bg-transparent border-b border-yellow-300 py-2 outline-none focus:border-yellow-400";
  const labelText = "text-xs text-gray-500 mb-2";

  return (
    <div>
      <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-6">
        Your personal information
      </h2>

      <form
        ref={formRef}
        onSubmit={onSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-8"
      >
        {/* First Name */}
        <div>
          <p className={labelText}>First Name</p>
          <input
            name="firstName"
            className={baseInput}
            placeholder="Give Your First Name"
            type="text"
            defaultValue={userDetails.firstName || ""}
          />
        </div>

        {/* Last Name */}
        <div>
          <p className={labelText}>Last Name</p>
          <input
            name="lastName"
            className={baseInput}
            placeholder="Give Your Last Name"
            type="text"
            defaultValue={userDetails.lastName || ""}
          />
        </div>

        {/* Email */}
        <div>
          <p className={labelText}>Email</p>
          <input
            className={baseInput}
            placeholder="Give Your Email"
            type="email"
            defaultValue={userDetails.email || ""}
            readOnly
          />
        </div>

        {/* Phone */}
        <div>
          <p className={labelText}>Phone</p>
          <input
            name="phone"
            className={baseInput}
            placeholder="Give Your Phone Number"
            type="tel"
            defaultValue={userDetails.phone || ""}
          />
        </div>

        {/* Address */}
        <div>
          <p className={labelText}>Address</p>
          <input
            name="address"
            className={baseInput}
            placeholder="Give Your Address"
            type="text"
            defaultValue={userDetails.address || ""}
          />
        </div>

        {/* Code postal */}
        <div>
          <p className={labelText}>Code postal</p>
          <input
            name="postalCode"
            className={baseInput}
            placeholder="Give Your Postal Code"
            type="text"
            defaultValue={userDetails.postalCode || ""}
          />
        </div>

        {/* City */}
        <div>
          <p className={labelText}>City</p>
          <input
            name="city"
            className={baseInput}
            placeholder="Give Your City"
            type="text"
            defaultValue={userDetails.city || ""}
          />
        </div>

        <div className="md:col-span-2 flex justify-end">
          <button
            type="submit"
            disabled={isUpdating}
            className="px-6 py-3 bg-[#F22542] text-white rounded-lg font-medium hover:shadow-lg transition-shadow disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isUpdating ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}
