// import React from "react";
// import { useState, useEffect } from "react";

// import {
//   UncontrolledDropdown,
//   DropdownMenu,
//   DropdownItem,
//   DropdownToggle,
// } from "reactstrap";
// import axios from "axios";
// import * as Icon from "react-feather";
// import { Route } from "react-router-dom";
// import axiosConfig from "../../../axiosConfig";

// const handleNavigation = (e, path) => {
//   e.preventDefault();
//   // history.push(path);
//   window.location.replace(path);
// };

// const NavbarUser = () => {
//   const [adminimg, setAdminimg] = useState([]);
//   // console.log(notifications);

//   const tokenVerify = () => {
//     let data = localStorage.getItem("ad-token");

//     sessionStorage.clear();
//     if (data === undefined || data === null) {
//       window.location.replace("/#/pages/login");
//     }
//   };

//   useEffect(() => {
//     tokenVerify();
//     async function getNotifications() {
//       try {
//         //axiosConfig.get(`/dlt_startup/${id}`)
//         let userId = JSON.parse(localStorage.getItem("userData"));
//         const data = await axiosConfig.get(`/pharma/pharma-by-id/${userId._id}`);
//         // /admin/viewoneadmin/${userId}

//         setAdminimg(data.data.Pharma);
//       } catch (error) {
//         console.log("SomeThing Wrong");
//       }
//     }
//     getNotifications();
//   }, []);

//   return (
//     <ul className="nav navbar-nav navbar-nav-user float-right">
//       <UncontrolledDropdown tag="li" className="dropdown-user nav-item">
//         <DropdownToggle tag="a" className="nav-link dropdown-user-link">
//           <div className="user-nav d-sm-flex d-none">
//             <span className="user-name text-bold-600" color="#fff">
//               {adminimg.name}
//             </span>
//             {/* <span className="user-status">Available</span> */}
//           </div>
//           <span data-tour="user">
//             <img
//               src={`https://node.yahuplus.in/Images/${adminimg.image}`}
//               className="round"
//               height="40"
//               width="40"
//               alt="avatar"
//             />
//           </span>
//         </DropdownToggle>
//         {/* {/ <UserDropdown {...this.props} /> /} */}
//         <DropdownMenu right>
//           <DropdownItem
//             tag="a"
//             href="#"
//             onClick={(e) => handleNavigation(e, "/#/Editprofile")}
//           >
//             <Icon.User size={14} className="mr-50" />
//             <span className="align-middle">Edit Profile</span>
//           </DropdownItem>

//           <DropdownItem divider />
//           <Route
//             render={({ history }) => (
//               <DropdownItem
//                 tag="a"
//                 onClick={(e) => {
//                   localStorage.removeItem("ad-token");
//                   window.location.replace("/#/pages/login");
//                 }}
//               >
//                 <Icon.Power size={14} className="mr-50" />
//                 <span className="align-middle">Log Out</span>
//               </DropdownItem>
//             )}
//           />
//         </DropdownMenu>
//       </UncontrolledDropdown>
//     </ul>
//   );
// };
// export default NavbarUser;

import React, { useState, useEffect } from "react";
import {
  UncontrolledDropdown,
  DropdownMenu,
  DropdownItem,
  DropdownToggle,
} from "reactstrap";
import * as Icon from "react-feather";
import { Route } from "react-router-dom";
import axiosConfig from "../../../axiosConfig";

const handleNavigation = (e, path) => {
  e.preventDefault();
  window.location.replace(path);
};

const NavbarUser = () => {
  const [pharmaData, setPharmaData] = useState({});

  // axiosConfig से बेस URL प्राप्त करना
  const baseURL = axiosConfig.defaults.baseURL;

  const tokenVerify = () => {
    let data = localStorage.getItem("ad-token");
    if (data === undefined || data === null) {
      sessionStorage.clear();
      window.location.replace("/#/pages/login");
    }
  };

  useEffect(() => {
    tokenVerify();

    async function getUserProfile() {
      try {
        const user = JSON.parse(localStorage.getItem("userData"));
        if (user && user._id) {
          const res = await axiosConfig.get(`/pharma/pharma-by-id/${user._id}`);
          // API Response के अनुसार Pharma ऑब्जेक्ट सेट करना
          setPharmaData(res.data.Pharma || {});
        }
      } catch (error) {
        console.log("Error fetching Navbar user data", error);
      }
    }
    getUserProfile();
  }, []);

  // इमेज URL बनाने का फंक्शन (बिना हार्डकोडेड डोमेन के)
  const getImageUrl = (imgName) => {
    if (!imgName) return "https://via.placeholder.com/40";
    // baseURL का उपयोग करके पाथ बनाना
    return `${baseURL}Images/${imgName}`;
  };

  return (
    <ul className="nav navbar-nav navbar-nav-user float-right">
      <UncontrolledDropdown tag="li" className="dropdown-user nav-item">
        <DropdownToggle tag="a" className="nav-link dropdown-user-link">
          <div className="user-nav d-sm-flex d-none">
            <span className="user-name text-bold-600" color="#fff">
              {pharmaData.name || "User"}
            </span>
          </div>
          <span data-tour="user">
            <img
              src={getImageUrl(pharmaData.image)}
              className="round shadow-sm"
              height="40"
              width="40"
              alt="avatar"
              onError={(e) => {
                e.target.src = "https://via.placeholder.com/40"; // इमेज न मिलने पर फालबैक
              }}
            />
          </span>
        </DropdownToggle>

        <DropdownMenu right>
          <DropdownItem
            tag="a"
            href="#"
            onClick={(e) => handleNavigation(e, "/#/Editprofile")}
          >
            <Icon.User size={14} className="mr-50" />
            <span className="align-middle">Edit Profile</span>
          </DropdownItem>

          <DropdownItem divider />

          <Route
            render={({ history }) => (
              <DropdownItem
                tag="a"
                onClick={(e) => {
                  localStorage.removeItem("ad-token");
                  localStorage.removeItem("userData");
                  window.location.replace("/#/pages/login");
                }}
              >
                <Icon.Power size={14} className="mr-50" />
                <span className="align-middle">Log Out</span>
              </DropdownItem>
            )}
          />
        </DropdownMenu>
      </UncontrolledDropdown>
    </ul>
  );
};

export default NavbarUser;