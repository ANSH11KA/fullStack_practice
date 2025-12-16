import React from "react";
import { useForm } from "react-hook-form";

const App = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    let r = await fetch("http://localhost:8000/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    let res = await r.text();

    console.log(data, res);
  };
  return (
    <div className="min-h-screen bg-red-400 flex justify-center items-center">
      {isSubmitting && <div>Loading...</div>}
      <form
        className="bg-white p-8 rounded-lg flex flex-col gap-2 shadow-lg w-full max-w-md"
        onSubmit={handleSubmit(onSubmit)}
      >
        {/* register your input into the hook by invoking the "register" function */}
        <input
          className="bg-blue-300 border border-blue-500 rounded-2xl p-2"
          placeholder="name..."
          type="text"
          {...register("username", {
            required: { value: true, message: "this username is compusory" },
            minLength: { value: 3, message: "minimum length is 3" },
            maxLength: { value: 8, message: "maximum length is 8" },
          })}
        />
        {errors.username && <p>{errors.username.message}</p>}

        {/* include validation with required or other standard HTML validation rules */}
        <input
          className="bg-blue-300  border-blue-500 border rounded-2xl p-2"
          placeholder="email..."
          type="email"
          {...register("email", {
            required: { value: true, message: "this email is compusory" },
          })}
        />
        {errors.email && <p>{errors.email.message}</p>}

        <input
          type="submit"
          disabled={isSubmitting}
          className="bg-blue-700 w-[120px] p-2 rounded-2xl ml-12 mt-3.5"
        />
      </form>
    </div>
  );
};

export default App;
