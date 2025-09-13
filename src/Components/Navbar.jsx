import React from "react";


const MainNavbar = ({ onRegisterClick, onLoginClick }) => {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
        
        {/* Left: Logo */}
         <div className="flex justify-center items-center py-0.5 bg-white">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdPhFEwlIq1yBLpIIviwVKLJxTyMurBwbt4-ADfNvwxtCq18T3I3fO_alSLXVZAeTOZec&usqp=CAU" alt="mca logo"  className="h-10 md:h-30 lg:h-50 w -auto object-cover" />
        </div>
        {/* 2nd Left : Logo*/
        }
        <div className="flex justify-center items-center py-0.5 bg-white">
          <img src="https://developedindiamission.org/wp-content/uploads/2021/10/logo.png" alt="dev ind mission"  className="h-14 md:h-30 lg:h-30 w -auto object-cover" />
        </div>

        {/* 3rd  : Logo*/}
         <div className="flex justify-center items-center py-0.5 bg-white">
          <img src="https://sdjindia.in//job_docs/logo/1731769592pm%20intern.png" alt="inter-logo"  className="h-14 md:h-30 lg:h-30 w -auto object-cover" />
        </div>
        {/* Right: Buttons */}
        <div className=" bottom-4 right-4 flex flex-col space-y-3">
            
          <button onClick={onRegisterClick} 
          className="flex items-center justify-center space-x-2 px-6 py-2 bg-orange-400 text-white font-semibold rounded-full shadow-md hover:bg-orange-500">
            <img src="https://media.istockphoto.com/id/1200064810/vector/user-profile-login-or-access-authentication-icon-button-people-account-sign-in-logo-sign.jpg?s=170667a&w=0&k=20&c=O-JtGX3Joqxy9tJfwQVznmu6j85yhQdd-kZ3sb2BEqM=" alt="" className="h-5 w-5 mr-2 rounded-full object-cover"/>
            Registration
          </button>
          <button onClick={onLoginClick}
          className="flex items-center justify-center space-x-2 px-6 py-2 bg-orange-400 text-white font-semibold rounded-full shadow-md hover:bg-orange-500">
             
            <img src="https://media.istockphoto.com/id/1200064810/vector/user-profile-login-or-access-authentication-icon-button-people-account-sign-in-logo-sign.jpg?s=170667a&w=0&k=20&c=O-JtGX3Joqxy9tJfwQVznmu6j85yhQdd-kZ3sb2BEqM=" alt="" className="h-5 w-5 mr-2 rounded-full object-cover"/>
            Login
          </button>
        </div>
      </div>
    </nav>
  );
};

export default MainNavbar;
