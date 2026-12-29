"use client";
import { useState } from "react";

const maleWeightClass = [
  "-59",
  "-66",
  "-74",
  "-83",
  "-93",
  "-105",
  "-120",
  "120+",
];
const femaleWeightClass = [
  "-47",
  "-52",
  "-57",
  "-63",
  "-69",
  "-76",
  "-84",
  "84+",
];
const genderOptions = ["Male", "Female"];

function PowerliftingSignupForm() {
  const [name, setName] = useState("");
  const [genderValue, setGenderValue] = useState("");
  const [weightClass, setWeightClass] = useState("");
  const [age, setAge] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    if (name === "") {
      setError("Please write in your name.");
      return;
    }

    if (genderValue === "") {
      setError("Please enter your gender.");
      return;
    }

    if (weightClass === "") {
      setError("Please enter your weight class.");
      return;
    }

    if (
      Number(age) <= 3 ||
      Number(age) >= 105 ||
      Number.isInteger(Number(age)) !== true
    ) {
      setError(
        "Please enter a valid age. Participants are only allowed to compete between 3 years and 105 years of age.",
      );

      return;
    }
    setError("");

    const registration = {
      name: name,
      gender: genderValue,
      weightClass: weightClass,
      age: Number(age),
    };
    console.log(registration);
    setName("");
    setGenderValue("");
    setWeightClass("");
    setAge("");
  }
  const weightClassOptions =
    genderValue === "Male"
      ? maleWeightClass
      : genderValue === "Female"
        ? femaleWeightClass
        : [];
  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="name">Name: </label>
      <input
        id="name"
        value={name}
        type="text"
        onChange={(e) => setName(e.target.value)}
      />

      <label htmlFor="age">Age:</label>
      <input
        id="age"
        value={age}
        type="number"
        min="3"
        max="105"
        step="1"
        onChange={(e) => setAge(e.target.value)}
      />

      <label htmlFor="gender">Gender: </label>
      <select
        id="gender"
        value={genderValue}
        onChange={(e) => {
          setGenderValue(e.target.value);
          setWeightClass("");
        }}
      >
        <option value="">Select Gender:</option>
        {genderOptions.map((value) => (
          <option key={value} value={value}>
            {value}
          </option>
        ))}
      </select>

      <label htmlFor="weightclass">Weight Class: </label>
      <select
        id="weightclass"
        value={weightClass}
        onChange={(e) => {
          setWeightClass(e.target.value);
        }}
      >
        <option value="">Select your weight class: </option>
        {weightClassOptions.map((value) => (
          <option key={value} value={value}>
            {value}
          </option>
        ))}
      </select>
      {error && <p>{error}</p>}
      <button type="submit">Register</button>
    </form>
  );
}

export default PowerliftingSignupForm;
