import React, { useState } from "react";
import RegistrationForm from "./SignUpForm";
import SignInForm from "./SignInForm";

const AuthPage = () => {
  const [view, setView] = useState("signIn"); // 'signUp' | 'signIn'

  return (
    <>
      {view === "signUp" && (
        <RegistrationForm onSwitchToSignIn={() => setView("signIn")} />
      )}
      {view === "signIn" && (
        <SignInForm
          onSwitchToSignUp={() => setView("signUp")}
        />
      )}
    </>
  );
};

export default AuthPage;
