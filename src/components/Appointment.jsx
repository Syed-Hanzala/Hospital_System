import React from "react";

function Appointment() {
  return (
    <>
      <form className="flex flex-col w-[50%] shadow-2xl mx-auto mt-10 p-4 rounded-2xl">
        <h2 className="text-3xl font-bold mb-7">Appointment Form</h2>

        <div className="flex flex-col mb-4">
          <label>Name</label>
          <input className="bg-slate-200 p-3" type="text" placeholder="Patient Name"></input>
        </div>

        <div className="flex flex-col mb-4">
          <label>Gender</label>
          <select className="bg-slate-200 p-3">
            <option selected>--Select--</option>
            <option value="Male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="flex flex-col mb-4">
          <label>Age</label>
          <input className="bg-slate-200 p-3" type="number" placeholder="enter your age"></input>
        </div>

        <div className="flex flex-col mb-4">
          <label>Appointment Date</label>
          <input className="bg-slate-200 p-3" type="datetime-local"></input>
        </div>

        <div className="flex flex-col mb-4">
          <label>Checkup For</label>
          <input className="bg-slate-200 p-3" type="text" placeholder="enter your issues"></input>
        </div>

        <button className="p-3 bg-emerald-500 text-white font-bold">Book Appointment</button>
      </form>
    </>
  );
}

export default Appointment;
