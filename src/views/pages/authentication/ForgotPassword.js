// import React from "react"
// import {
//   Card,
//   CardHeader,
//   CardTitle,
//   CardBody,
//   Row,
//   Col,
//   FormGroup,
//   Form,
//   Input,
//   Button,
//   Label
// } from "reactstrap"
// import fgImg from "../../../assets/img/pages/forgot-password.png"
// import { history } from "../../../history"
// import "../../../assets/scss/pages/authentication.scss"
// import { Route } from 'react-router-dom'
// import axios from "axios";

// class ForgotPassword extends React.Component {
//   state = {
//     email:"",
//     errorValidation:'please enter correct email number',
//     isError:false
//   };

//   handlechange = (e) => {
//     e.preventDefault();
//     this.setState({ isError: false });
//     this.setState({ [e.target.name]: e.target.value });
//   };

//    validatePhone = (text) => {
//    if (/^[6789][0-9]{9}$/.test(text)) {
//       return true;
//     }
//     return false;
//   };

//   handleOtp = async (e) => {
//     e.preventDefault();
//     const {email} = this.state;
//     var isValid = await this.validatePhone(email)
//     if(isValid === false){
//       this.setState({ isError: true });

//        return true;
//     }
//     var payload = {
//       email : email
//     }
//     axios
//     .post("http://15.206.122.110:4000/api/dealer/signupsendotp", payload)
//     .then((response) => {
//       console.log(response.data);
//       if(response.data.status === 'success'){
//         console.log('#@@@@@@@@@@@@@@@',response.data.otp);
//       this.props.history.push("/pages/otp-verify/?&email="+email+"&id="+response.data._id)

//         // localStorage.setItem("auth", response.data.data?._id);
//         // window.location.replace("/#/");
//       }

//     })
//     .catch((error) => {
//       console.log(error.response);
//     });
// };

//   render() {
//     const {isError,errorValidation} = this.state;
//     return (
//       <Row className="m-0 justify-content-center">
//         <Col
//           sm="8"
//           xl="7"
//           lg="10"
//           md="8"
//           className="d-flex justify-content-center"
//         >
//           <Card className="bg-authentication rounded-0 mb-0 w-100">
//             <Row className="m-0">
//               <Col
//                 lg="6"
//                 className="d-lg-block d-none text-center align-self-center"
//               >
//                 <img src={fgImg} alt="fgImg" />
//               </Col>
//               <Col lg="6" md="12" className="p-0">
//                 <Card className="rounded-0 mb-0 px-2 py-1">
//                   <CardHeader className="pb-1">
//                     <CardTitle>
//                       <h4 className="mb-0">Recover your password</h4>
//                     </CardTitle>
//                   </CardHeader>
//                   <p className="px-2 auth-title">
//                     Please enter your  email Number and we'll send you
//                     OTP,  for  reset your password.
//                   </p>
//                   <CardBody className="pt-1 pb-0">
//                     <Form>
//                       <FormGroup className="form-label-group">
//                         <Input type="number" name="email"
//                          value={this.state.email}
//                          onChange={this.handlechange} placeholder="email Number" required />
//                         <Label>email Number</Label>
//                         <span style={{color:'red'}}>{isError ? errorValidation: null}</span>
//                       </FormGroup>
//                       <div className="float-md-left d-block mb-1">
//                       <Route render={({ history}) => (
//                         <Button.Ripple
//                           color="primary"
//                           outline
//                           className="px-75 btn-block"
//                           onClick={() => this.props.history.push("/pages/login")}
//                           // onClick={() => history.push("/pages/login")}
//                         >
//                           Back to Login
//                         </Button.Ripple> 
//                         )}
//                      />
//                       </div>
//                       <div className="float-md-right d-block mb-1">
//                         <Button.Ripple
//                           color="primary"
//                           type="submit"
//                           className="px-75 btn-block"
//                           onClick={this.handleOtp}
//                         >
//                           Recover Password
//                         </Button.Ripple>
//                       </div>
//                     </Form>
//                   </CardBody>
//                 </Card>
//               </Col>
//             </Row>
//           </Card>
//         </Col>
//       </Row>
//     )
//   }
// }
// export default ForgotPassword



import React, { useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardBody,
  Row,
  Col,
  FormGroup,
  Form,
  Input,
  Button,
  Label
} from "reactstrap";
import fgImg from "../../../assets/img/pages/forgot-password.png";
import { useHistory } from "react-router-dom";
import axiosConfig from '../../../axiosConfig'
import "../../../assets/scss/pages/authentication.scss";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [isError, setIsError] = useState(false);
  const [errorValidation, setErrorValidation] = useState("Please enter a correct email number");
  const history = useHistory();

  const handleChange = (e) => {
    setIsError(false);
    setEmail(e.target.value);
  };

  const validateEmail = (text) => {
    return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(text);
  };

  const handleOtp = async (e) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      setIsError(true);
      return;
    }

    const payload = { email };

    try {
      const response = await axiosConfig.post("/pharma/reset-password", payload);
      if (response.data.status) {
        localStorage.setItem("email",JSON.stringify(response.data.admin))
        localStorage.setItem("userData",JSON.stringify(response.data.admin))
        history.push(`/pages/otp-Screen`);
      }
    } catch (error) {
      console.error(error.response);
    }
  };

  return (
    <Row className="m-0 justify-content-center">
      <Col sm="8" xl="7" lg="10" md="8" className="d-flex justify-content-center">
        <Card className="bg-authentication rounded-0 mb-0 w-100">
          <Row className="m-0">
            <Col lg="6" className="d-lg-block d-none text-center align-self-center">
              <img src={fgImg} alt="Forgot Password Illustration" />
            </Col>
            <Col lg="6" md="12" className="p-0">
              <Card className="rounded-0 mb-0 px-2 py-1">
                <CardHeader className="pb-1">
                  <CardTitle>
                    <h4 className="mb-0">Recover your password</h4>
                  </CardTitle>
                </CardHeader>
                <p className="px-2 auth-title">
                  Please enter your email Number and we'll send you an OTP to reset your password.
                </p>
                <CardBody className="pt-1 pb-0">
                  <Form onSubmit={handleOtp}>
                    <FormGroup className="form-label-group">
                      <Input
                        type="email"
                        name="email"
                        value={email}
                        onChange={handleChange}
                        placeholder="Email Address"
                        required
                      />
                      <Label>Email Address</Label>
                      {isError && <span style={{ color: "red" }}>{errorValidation}</span>}
                    </FormGroup>
                    <div className="float-md-left d-block mb-1">
                      <Button.Ripple
                        color="primary"
                        outline
                        className="px-75 btn-block"
                        onClick={() => history.push("/pages/login")}
                      >
                        Back to Login
                      </Button.Ripple>
                    </div>
                    <div className="float-md-right d-block mb-1">
                      <Button.Ripple
                        color="primary"
                        type="submit"
                        className="px-75 btn-block"
                      >
                        Recover Password
                      </Button.Ripple>
                    </div>
                  </Form>
                </CardBody>
              </Card>
            </Col>
          </Row>
        </Card>
      </Col>
    </Row>
  );
};

export default ForgotPassword;
