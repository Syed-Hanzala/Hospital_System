import React, { useState } from "react";

import Data from "../assets/MOCK_DATA.json";


function Doctors() {
  const [search, setSearch] = useState("");

  return (
    <div>
      <h1 className="text-center my-20 text-4xl font-bold">Our Doctors</h1>

      <div className="container text-center mb-10">
        <input
          onChange={(e) => setSearch(e.target.value.toLowerCase())}
          className="border border-gray-400 focus:border-emerald-500 px-2"
          type="text"
          placeholder="Search Doctor"
        ></input>
      </div>

      <div className="doctors mt-10 flex items-center md:flex-row flex-col gap-4 justify-center mb-10">
        {Data.filter((doctor) => {
          return search.toLowerCase === ""
            ? doctor
            : doctor.name.toLowerCase().includes(search);
        }).map((Doctor, index) => {
          return (
              <div
                key={Doctor.id}
                className="card bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 w-[320px] border border-gray-100"
              >
                <div className="text-center mb-4">
                  <img
                    className="w-24 h-24 object-cover rounded-full mx-auto border-4 border-emerald-100 shadow-md"
                    src={Doctor.photo_url}
                    alt="{doctor.name}"
                  />
                </div>
                <div className="text-center space-y-3">
                  <h2 className="text-xl font-bold text-gray-800">
                    {Doctor.name}
                  </h2>
                  <div className="bg-emerald-50 rounded-lg px-3 py-2">
                    <p className="text-emerald-600 font-semibold">
                      {Doctor.speciality}
                    </p>
                    <p className="text-sm text-emerald-500">
                      {Doctor.experience}Yrs+ Experience
                    </p>
                  </div>
                  {/* <p className='text-gray-600 text-sm leading-relaxed'>{doctor.about}</p> */}
                </div>
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200">
                    Book Appointment
                  </button>
                </div>
              </div>
          );
        })}
      </div>
    </div>
  );
}

export default Doctors;
