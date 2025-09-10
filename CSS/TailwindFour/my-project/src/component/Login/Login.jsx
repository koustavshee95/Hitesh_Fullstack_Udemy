import React from "react";

export const Login = () => {
  return (
    <>
      <h2 className="">Login</h2>
      <form>
        <div>
          <label htmlFor="email">Email</label>
          <input type="email" name="" id="email" placeholder="Email" />
        </div>
        <div>
          <label htmlFor="password">Password</label>
          <input type="password" id="password" name="" placeholder="Password" />
        </div>

        <button>Submit</button>
      </form>
    </>
  );
};
