import React from 'react'

function Doctors() {

  const Data = [
      {
        name:"Dishant Aarak",
        specialist: "Hakim",
        exp:"10yrs +",
        about: "Specialist in Ai and ML with DevOps",
        photo_url:"https://media.licdn.com/dms/image/v2/D5603AQGULcLjJ5VxEw/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1703738968413?e=2147483647&v=beta&t=APHOWDhCObY6W4g66H6VF8o7QgqHSntk56hLfrOvO7Q"
      },
      {
        name:"Mahekk",
        specialist: "Neurologist",
        exp:"50yrs +",
        about: "Specialist and having knowledge Cyber Crime",
        photo_url:"https://dazzlerr.s3.amazonaws.com/33197/DF06492E-6CF5-48EF-A652-3FE0BDCB2EB4.jpg"
      },
      {
        name:"Doctor Strange",
        specialist: "Dark Dimension",
        exp:"100yrs +",
        about: "Ai and ML with DevOps",
        photo_url:"https://upload.wikimedia.org/wikipedia/en/1/18/Benedict_Cumberbatch_as_Doctor_Strange.jpeg"
      },
      
  ];

  return (
    <>
    <h1 className='text-center text-4xl font-bold text-emerald-500 mt-8'>Our Specialist</h1>
    <div className='doctors mt-10 flex items-center md:flex-row flex-col gap-4 justify-center mb-10'>
       {
        Data.map((doctor,index)=>{
          return(
            <div className="card bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 w-[320px] border border-gray-100" key={index}>
              <div className="text-center mb-4">
                <img 
                  className='w-24 h-24 object-cover rounded-full mx-auto border-4 border-emerald-100 shadow-md' 
                  src={doctor.photo_url} 
                  alt={doctor.name}
                />
              </div>
              <div className="text-center space-y-3">
                <h2 className='text-xl font-bold text-gray-800'>{doctor.name}</h2>
                <div className="bg-emerald-50 rounded-lg px-3 py-2">
                  <p className='text-emerald-600 font-semibold'>{doctor.specialist}</p>
                  <p className='text-sm text-emerald-500'>{doctor.exp} Experience</p>
                </div>
                <p className='text-gray-600 text-sm leading-relaxed'>{doctor.about}</p>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100">
                <button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200">
                  Book Appointment
                </button>
              </div>
            </div>
          )
        })
       }
    </div>
    </>
  )
}

export default Doctors