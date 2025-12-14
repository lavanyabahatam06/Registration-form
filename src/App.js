import { BrowserRouter, Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import "./App.css";

/* ================= FORM PAGE ================= */
function FormPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    password: "",
    showPassword: false,
    countryCode: "+91",
    phone: "",
    country: "",
    city: "",
    pan: "",
    aadhaar: "",
  });

  const [touched, setTouched] = useState({});

  const errors = {
    firstName: !form.firstName && "Required",
    lastName: !form.lastName && "Required",
    username: form.username.length < 4 && "Min 4 characters",
    email: !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email) && "Invalid Email",
    password: !/^(?=.*\d).{6,}$/.test(form.password) && "Min 6 chars + number",
    phone: !/^\d{10}$/.test(form.phone) && "10 digits only",
    country: !form.country && "Required",
    city: !form.city && "Required",
    pan: !/^[A-Z]{5}\d{4}[A-Z]$/.test(form.pan) && "ABCDE1234F",
    aadhaar: !/^\d{12}$/.test(form.aadhaar) && "12 digits",
  };

  const isValid = Object.values(errors).every((e) => !e);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleBlur = (e) =>
    setTouched({ ...touched, [e.target.name]: true });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isValid) navigate("/success", { state: form });
  };

  const Field = ({ label, name, type = "text" }) => (
    <div className={`field ${touched[name] && errors[name] ? "error" : ""}`}>
      <label>{label}</label>
      <input
        type={type}
        name={name}
        value={form[name]}
        onChange={handleChange}
        onBlur={handleBlur}
      />
      {touched[name] && errors[name] && <span>{errors[name]}</span>}
    </div>
  );

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Registration Form</h2>

      <div className="grid">
        <Field label="First Name" name="firstName" />
        <Field label="Last Name" name="lastName" />
        <Field label="Username" name="username" />
        <Field label="Email" name="email" />

        <div className={`field ${touched.password && errors.password ? "error" : ""}`}>
          <label>Password</label>
          <div className="row">
            <input
              type={form.showPassword ? "text" : "password"}
              name="password"
              value={form.password}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            <button
              type="button"
              onClick={() => setForm({ ...form, showPassword: !form.showPassword })}
            >
              {form.showPassword ? "Hide" : "Show"}
            </button>
          </div>
          {touched.password && errors.password && <span>{errors.password}</span>}
        </div>

        <div className={`field ${touched.phone && errors.phone ? "error" : ""}`}>
          <label>Phone</label>
          <div className="row">
            <select
              name="countryCode"
              value={form.countryCode}
              onChange={handleChange}
            >
              <option>+91</option>
              <option>+1</option>
              <option>+44</option>
            </select>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              onBlur={handleBlur}
            />
          </div>
          {touched.phone && errors.phone && <span>{errors.phone}</span>}
        </div>

        <Field label="Country" name="country" />
        <Field label="City" name="city" />
        <Field label="PAN" name="pan" />
        <Field label="Aadhaar" name="aadhaar" />
      </div>

      <button disabled={!isValid} className="submit-btn">
        Submit
      </button>
    </form>
  );
}

/* ================= SUCCESS PAGE ================= */
function SuccessPage() {
  const { state } = useLocation();

  return (
    <div className="card">
      <h2>Form Submitted Successfully 🎉</h2>
      <pre>{JSON.stringify(state, null, 2)}</pre>
    </div>
  );
}

/* ================= MAIN APP ================= */
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<FormPage />} />
        <Route path="/success" element={<SuccessPage />} />
      </Routes>
    </BrowserRouter>
  );
}
