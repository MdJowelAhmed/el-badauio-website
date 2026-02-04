"use client";

import { store } from "@/redux/store";
import { Toaster } from "react-hot-toast";
import { Provider } from "react-redux";

const CustomProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <Provider store={store}>
        <Toaster />
        {children}
      </Provider>
    </div>
  );
};

export default CustomProvider;
