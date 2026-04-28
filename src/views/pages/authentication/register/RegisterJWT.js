// import Swal from 'sweetalert2';
// import React from "react"
// import {
//   Form, FormGroup, Input, Label, Button, Row,
//   Col,
// } from "reactstrap"
// import Checkbox from "../../../../components/@vuexy/checkbox/CheckboxesVuexy"
// import { Check } from "react-feather"
// import { connect } from "react-redux"
// import { signupWithJWT } from "../../../../redux/actions/auth/registerActions"
// import { history } from "../../../../history"
// import { Link } from "react-router-dom/cjs/react-router-dom"
// import axiosConfig from '../../../../axiosConfig'

// class RegisterJWT extends React.Component {
//   constructor(props) {
//     super(props);
//     this.state = {
//       file: '',
//       name: '',
//       email: '',
//       mobileNumber: '',
//       licenseNumber: '',
//       password: '',
//       confirmPassword: '',
//       panNo: '',
//       gstNo: '',
//       address1: '',
//       city1: '',
//       state1: '',
//       country1: '',
//       address2: '',
//       city2: '',
//       state2: '',
//       country2: '',
//       address3: '',
//       city3: '',
//       state3: '',
//       country3: '',
//       error: '',
//       success: ''// Initial state with one empty address field
//     };
//   }
//   handleChange = (e) => {
//     this.setState({ [e.target.name]: e.target.value });
//   }
//   handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const response = await axiosConfig.post('/pharma/pharma-register', this.state);
//       console.log(response.data);
//       this.setState({ success: 'Form submitted successfully.', error: '' });
//       Swal.fire({
//         icon: 'success',
//         title: 'Success!',
//         text: 'Form submitted successfully.',
//         confirmButtonColor: '#3085d6',
//         confirmButtonText: 'OK'
//       }).then((result) => {
//         if (result.isConfirmed) {

//           window.location.reload();
//         }
//       });

//     } catch (error) {
//       console.error('Error occurred:', error);
//       this.setState({ error: 'An error occurred. Please try again.', success: '' });
//     }
//   }


//   render() {
//     const { error, success } = this.state;
//     return (
//       <>
//         <div style={{ maxHeight: '500px', overflowY: 'auto' }}>
//           <div className="m-1">
//             {error && <p style={{ color: 'red' }}>{error}</p>}
//             {success && <p style={{ color: 'green' }}>{success}</p>}
//             <Form onSubmit={this.handleSubmit}>
//               <Row className="">
//                 <Col xl="6" lg="6" md="6">
//                   <FormGroup className="form-label-group">
//                     <Input
//                       type="text" name="name" value={this.state.name} onChange={this.handleChange} required
//                     />
//                     <Label>Name</Label>
//                   </FormGroup>
//                 </Col>
//                 <Col xl="6" lg="6" md="6">
//                   <FormGroup className="form-label-group">
//                     <Input
//                       required
//                       type="email" name="email" value={this.state.email} onChange={this.handleChange}
//                     />
//                     <Label>Email</Label>
//                   </FormGroup>
//                 </Col>
//               </Row>

//               <Row>

//                 <Col md="6">
//                   <FormGroup className="form-label-group">
//                     <Input
//                       type="text" name="address1" value={this.state.address1} onChange={this.handleChange} required
//                     />
//                     <Label>Address 1</Label>
//                   </FormGroup>
//                 </Col>
//                 <Col md="6">
//                   <FormGroup className="form-label-group">
//                     <Input
//                       type="text" name="city1" value={this.state.city1} onChange={this.handleChange} required
//                     />
//                     <Label>City</Label>
//                   </FormGroup>
//                 </Col>
//                 <Col md="6">
//                   <FormGroup className="form-label-group">
//                     <Input
//                       type="text" name="state1" value={this.state.state1} onChange={this.handleChange} required
//                     />
//                     <Label>State</Label>
//                   </FormGroup>
//                 </Col>
//                 <Col md="6">
//                   <FormGroup className="form-label-group">
//                     <Input
//                       type="text" name="country1" value={this.state.country1} onChange={this.handleChange} required
//                     />
//                     <Label>Country</Label>
//                   </FormGroup>
//                 </Col>
//               </Row>

//               <Row>

//                 <Col md="6">
//                   <FormGroup className="form-label-group">
//                     <Input
//                       type="text" name="address2" value={this.state.address2} onChange={this.handleChange}
//                     />
//                     <Label>Address 2</Label>
//                   </FormGroup>
//                 </Col>
//                 <Col md="6">
//                   <FormGroup className="form-label-group">
//                     <Input
//                       type="text" name="city2" value={this.state.city2} onChange={this.handleChange}
//                     />
//                     <Label>City</Label>
//                   </FormGroup>
//                 </Col>
//                 <Col md="6">
//                   <FormGroup className="form-label-group">
//                     <Input
//                       type="text" name="state2" value={this.state.state2} onChange={this.handleChange}
//                     />
//                     <Label>State</Label>
//                   </FormGroup>
//                 </Col>
//                 <Col md="6">
//                   <FormGroup className="form-label-group">
//                     <Input
//                       type="text" name="country2" value={this.state.country2} onChange={this.handleChange}
//                     />
//                     <Label>Country</Label>
//                   </FormGroup>
//                 </Col>
//               </Row>

//               <Row>

//                 <Col md="6">
//                   <FormGroup className="form-label-group">
//                     <Input
//                       type="text" name="address3" value={this.state.address3} onChange={this.handleChange}
//                     />
//                     <Label>Address 3</Label>
//                   </FormGroup>
//                 </Col>
//                 <Col md="6">
//                   <FormGroup className="form-label-group">
//                     <Input
//                       type="text" name="city3" value={this.state.city3} onChange={this.handleChange}
//                     />
//                     <Label>City</Label>
//                   </FormGroup>
//                 </Col>
//                 <Col md="6">
//                   <FormGroup className="form-label-group">
//                     <Input
//                       type="text" name="state3" value={this.state.state3} onChange={this.handleChange}
//                     />
//                     <Label>State</Label>
//                   </FormGroup>
//                 </Col>
//                 <Col md="6">
//                   <FormGroup className="form-label-group">
//                     <Input
//                       type="text" name="country3" value={this.state.country3} onChange={this.handleChange}
//                     />
//                     <Label>Country</Label>
//                   </FormGroup>
//                 </Col>
//               </Row>







//               <Row>
//                 <Col xl="6" lg="6" md="6">
//                   <FormGroup className="form-label-group">
//                     <Input
//                       type="text" required name="mobileNumber" value={this.state.mobileNumber} onChange={this.handleChange}
//                     />

//                     <Label>Phone No.</Label>
//                   </FormGroup>
//                 </Col>
//                 <Col xl="6" lg="6" md="6">
//                   <FormGroup className="form-label-group">
//                     <Input
//                       type="text" required name="licenseNumber" value={this.state.licenseNumber} onChange={this.handleChange}
//                     />
//                     <Label>License No.</Label>
//                   </FormGroup>
//                 </Col>
//                 <Col xl="6" lg="6" md="6">
//                   <FormGroup className="form-label-group">
//                     <Input
//                       type="text" required name="panNo" value={this.state.panNo} onChange={this.handleChange}
//                     />
//                     <Label>Pan Card No.</Label>
//                   </FormGroup>
//                 </Col>
//                 <Col xl="6" lg="6" md="6">
//                   <FormGroup className="form-label-group">
//                     <Input required
//                       type="text" name="gstNo" value={this.state.gstNo} onChange={this.handleChange}
//                     />
//                     <Label> GST No.</Label>
//                   </FormGroup>
//                 </Col>
//                 <Col xl="6" lg="6" md="6">
//                   <FormGroup className="form-label-group">
//                     <Input required
//                       type="password" name="password" value={this.state.password} onChange={this.handleChange}
//                     />
//                     <Label>Password</Label>
//                   </FormGroup>
//                 </Col>
//                 <Col xl="6" lg="6" md="6">
//                   <FormGroup className="form-label-group">
//                     <Input required
//                       type="password" name="confirmPassword" value={this.state.confirmPassword} onChange={this.handleChange}
//                     />
//                     <Label>Confirm Password</Label>
//                   </FormGroup>
//                 </Col>
//                 <Col xl="6" lg="6" md="6">
//                   <FormGroup className="form-label-group">
//                     <Input
//                       type="file" required name="file" onChange={this.handleChange}
//                     />
//                     <Label>Image</Label>
//                   </FormGroup>
//                 </Col>
//               </Row>

//               <FormGroup>
//                 <Checkbox
//                   color="primary"
//                   icon={<Check className="vx-icon" size={16} />}
//                   label=" I accept the terms & conditions."
//                   defaultChecked={false}
//                 />
//               </FormGroup>
//               <Row>
//                 <Col lg='4' xl='4' md='4' xs='12'>
//                   <Button.Ripple color="primary" type="submit" style={{ width: '8.5rem' }}>
//                     Register
//                   </Button.Ripple>
//                 </Col>
//                 <Col lg='8' xl='8' md='8' xs='12'>
//                   <div className="mt-2">
//                     <Link to={'/pages/login'}>
//                       Already have an account?  Login Here..

//                     </Link>

//                   </div>
//                 </Col>
//               </Row>



//             </Form>
//           </div>
//         </div>

//       </>


//     )
//   }
// }
// const mapStateToProps = state => {
//   return {
//     values: state.auth.register
//   }
// }
// export default connect(mapStateToProps, { signupWithJWT })(RegisterJWT)


// import React from "react";
// import { Form, FormGroup, Input, Label, Button, Row, Col, Card, CardBody } from "reactstrap";
// import { Check } from "react-feather";
// import Checkbox from "../../../../components/@vuexy/checkbox/CheckboxesVuexy";
// import { connect } from "react-redux";
// import { signupWithJWT } from "../../../../redux/actions/auth/registerActions";
// import { Link } from "react-router-dom";
// import Swal from 'sweetalert2';
// import axiosConfig from '../../../../axiosConfig';

// class RegisterJWT extends React.Component {
//   constructor(props) {
//     super(props);
//     this.state = {
//       // API Parameters
//       name: '',
//       email: '',
//       mobileNumber: '',
//       licenseNumber: '',
//       password: '',
//       confirmPassword: '',
//       panNo: '',
//       gstNo: '',
//       address1: '', city1: '', state1: '', country1: '',
//       address2: '', city2: '', state2: '', country2: '',
//       address3: '', city3: '', state3: '', country3: '',
//       file: null, // Image file object
//       loading: false
//     };
//   }

//   handleChange = (e) => {
//     if (e.target.name === "file") {
//       this.setState({ file: e.target.files[0] });
//     } else {
//       this.setState({ [e.target.name]: e.target.value });
//     }
//   };

//   handleSubmit = async (e) => {
//     e.preventDefault();
//     const { name, email, mobileNumber, licenseNumber, password, confirmPassword, panNo, gstNo, file, 
//             address1, city1, state1, country1, address2, city2, state2, country2, address3, city3, state3, country3 } = this.state;

//     if (password !== confirmPassword) {
//       Swal.fire("Error", "Passwords do not match!", "error");
//       return;
//     }

//     try {
//       this.setState({ loading: true });

//       const formData = new FormData();
      
  
//       formData.append("image", file); 
      
//       formData.append("name", name);
//       formData.append("email", email);
//       formData.append("mobileNumber", mobileNumber);
//       formData.append("licenseNumber", licenseNumber);
//       formData.append("password", password);
//       formData.append("confirmPassword", confirmPassword);
//       formData.append("panNo", panNo);
//       formData.append("gstNo", gstNo);
      
//       // Addresses
//       formData.append("address1", address1);
//       formData.append("city1", city1);
//       formData.append("state1", state1);
//       formData.append("country1", country1);
      
//       formData.append("address2", address2 || "");
//       formData.append("city2", city2 || "");
//       formData.append("state2", state2 || "");
//       formData.append("country2", country2 || "");
      
//       formData.append("address3", address3 || "");
//       formData.append("city3", city3 || "");
//       formData.append("state3", state3 || "");
//       formData.append("country3", country3 || "");

//       // 1. Register API Call
//       const response = await axiosConfig.post('/pharma/pharma-register', formData);

//       if (response.data.status === true || response.data.status === "success") {
//         this.setState({ loading: false });

//         // 2. OTP Popup with 60s Timer
//         let timerInterval;
//         const { value: otpEntered } = await Swal.fire({
//           title: "Verify Your Email",
//           html: `OTP has been sent to <b>${email}</b> <br/> Expires in: <b id="timer" style="color:red">60</b> seconds`,
//           input: "number",
//           inputAttributes: { maxlength: 6, autofocus: true },
//           inputPlaceholder: "Enter 6-digit OTP",
//           showCancelButton: true,
//           confirmButtonText: "Verify OTP",
//           allowOutsideClick: false,
//           didOpen: () => {
//             let timeLeft = 60;
//             const timerEl = Swal.getHtmlContainer().querySelector("#timer");
//             timerInterval = setInterval(() => {
//               timeLeft--;
//               if (timerEl) timerEl.textContent = timeLeft;
//               if (timeLeft <= 0) {
//                 clearInterval(timerInterval);
//                 Swal.showValidationMessage("OTP Expired. Please try again.");
//                 Swal.disableConfirmButton();
//               }
//             }, 1000);
//           },
//           willClose: () => clearInterval(timerInterval),
//           inputValidator: (value) => {
//             if (!value) return "Please enter the OTP!";
//           }
//         });

//         if (otpEntered) {
//           // 3. Verify API Call
//           const verifyRes = await axiosConfig.post('/pharma/verify', {
//             email: email,
//             otp: otpEntered
//           });

//           if (verifyRes.data.status === true || verifyRes.data.status === "success") {
//             Swal.fire({
//               icon: "success",
//               title: "Verified Successfully!",
//               text: "Redirecting to Login Page...",
//               timer: 2000,
//               showConfirmButton: false
//             });
//             setTimeout(() => this.props.history.push("/pages/login"), 2000);
//           } else {
//             Swal.fire("Error", verifyRes.data.message || "Invalid OTP", "error");
//           }
//         }
//       }
//     } catch (error) {
//       this.setState({ loading: false });
//       // Multer/Server Error Handling
//       const errorMsg = error.response?.data?.message || "Server Error (500). Possible duplicate email or wrong file field name.";
//       Swal.fire("Registration Error", errorMsg, "error");
//     }
//   };

//   render() {
//     return (
//       <CardBody className="pt-1">
//         <div style={{ maxHeight: '70vh', overflowY: 'auto', paddingRight: '10px' }}>
//           <Form onSubmit={this.handleSubmit}>
//             <h5 className="mb-2">Pharma Registration</h5>
//             <Row>
//               <Col md="6">
//                 <FormGroup className="form-label-group">
//                   <Input type="text" name="name" value={this.state.name} onChange={this.handleChange} required />
//                   <Label>Pharmacy Name</Label>
//                 </FormGroup>
//               </Col>
//               <Col md="6">
//                 <FormGroup className="form-label-group">
//                   <Input type="email" name="email" value={this.state.email} onChange={this.handleChange} required />
//                   <Label>Email Address</Label>
//                 </FormGroup>
//               </Col>
//               <Col md="6">
//                 <FormGroup className="form-label-group">
//                   <Input type="text" name="mobileNumber" value={this.state.mobileNumber} onChange={this.handleChange} required />
//                   <Label>Mobile Number</Label>
//                 </FormGroup>
//               </Col>
//               <Col md="6">
//                 <FormGroup className="form-label-group">
//                   <Input type="text" name="licenseNumber" value={this.state.licenseNumber} onChange={this.handleChange} required />
//                   <Label>License Number</Label>
//                 </FormGroup>
//               </Col>
//             </Row>

//             <h6 className="mt-1 text-primary">Address Details (Primary)</h6>
//             <Row>
//               <Col md="6">
//                 <FormGroup className="form-label-group">
//                   <Input type="text" name="address1" value={this.state.address1} onChange={this.handleChange} required />
//                   <Label>Address 1</Label>
//                 </FormGroup>
//               </Col>
//               <Col md="2">
//                 <FormGroup className="form-label-group">
//                   <Input type="text" name="city1" value={this.state.city1} onChange={this.handleChange} required />
//                   <Label>City</Label>
//                 </FormGroup>
//               </Col>
//               <Col md="2">
//                 <FormGroup className="form-label-group">
//                   <Input type="text" name="state1" value={this.state.state1} onChange={this.handleChange} required />
//                   <Label>State</Label>
//                 </FormGroup>
//               </Col>
//               <Col md="2">
//                 <FormGroup className="form-label-group">
//                   <Input type="text" name="country1" value={this.state.country1} onChange={this.handleChange} required />
//                   <Label>Country</Label>
//                 </FormGroup>
//               </Col>
//             </Row>

//             <h6 className="mt-1 text-secondary">Tax & Legal Info</h6>
//             <Row>
//               <Col md="6">
//                 <FormGroup className="form-label-group">
//                   <Input type="text" name="panNo" value={this.state.panNo} onChange={this.handleChange} required />
//                   <Label>PAN Card No.</Label>
//                 </FormGroup>
//               </Col>
//               <Col md="6">
//                 <FormGroup className="form-label-group">
//                   <Input type="text" name="gstNo" value={this.state.gstNo} onChange={this.handleChange} required />
//                   <Label>GST Number</Label>
//                 </FormGroup>
//               </Col>
//               <Col md="6">
//                 <FormGroup className="form-label-group">
//                   <Input type="password" name="password" value={this.state.password} onChange={this.handleChange} required />
//                   <Label>Password</Label>
//                 </FormGroup>
//               </Col>
//               <Col md="6">
//                 <FormGroup className="form-label-group">
//                   <Input type="password" name="confirmPassword" value={this.state.confirmPassword} onChange={this.handleChange} required />
//                   <Label>Confirm Password</Label>
//                 </FormGroup>
//               </Col>
//               <Col md="12">
//                 <FormGroup>
//                   <Label>Upload License Image (Required)</Label>
//                   <Input type="file" name="file" onChange={this.handleChange} required />
//                 </FormGroup>
//               </Col>
//             </Row>

//             {/* Address 2 & 3 (Optional) */}
//             <Row className="d-none">
//                 <Input type="hidden" name="address2" value="" />
//                 <Input type="hidden" name="address3" value="" />
//             </Row>

//             <FormGroup>
//               <Checkbox
//                 color="primary"
//                 icon={<Check className="vx-icon" size={16} />}
//                 label="I accept the terms & conditions."
//                 defaultChecked={true}
//               />
//             </FormGroup>
            
//             <div className="d-flex justify-content-between">
//               <Button.Ripple color="primary" type="submit" disabled={this.state.loading}>
//                 {this.state.loading ? "Processing..." : "Register Now"}
//               </Button.Ripple>
//               <Link to="/pages/login" className="btn btn-outline-primary">Login Instead</Link>
//             </div>
//           </Form>
//         </div>
//       </CardBody>
//     );
//   }
// }

// const mapStateToProps = (state) => ({ values: state.auth.register });
// export default connect(mapStateToProps, { signupWithJWT })(RegisterJWT);


import React from "react";
import { Form, FormGroup, Input, Label, Button, Row, Col, Card, CardBody } from "reactstrap";
import { Check } from "react-feather";
import Checkbox from "../../../../components/@vuexy/checkbox/CheckboxesVuexy";
import { connect } from "react-redux";
import { signupWithJWT } from "../../../../redux/actions/auth/registerActions";
import { Link, withRouter } from "react-router-dom"; // Change 1: withRouter import kiya
import Swal from 'sweetalert2';
import axiosConfig from '../../../../axiosConfig';

class RegisterJWT extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      name: '',
      email: '',
      mobileNumber: '',
      licenseNumber: '',
      password: '',
      confirmPassword: '',
      panNo: '',
      gstNo: '',
      address1: '', city1: '', state1: '', country1: '',
      address2: '', city2: '', state2: '', country2: '',
      address3: '', city3: '', state3: '', country3: '',
      file: null, 
      loading: false
    };
  }

  handleChange = (e) => {
    if (e.target.name === "file") {
      this.setState({ file: e.target.files[0] });
    } else {
      this.setState({ [e.target.name]: e.target.value });
    }
  };

  handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, mobileNumber, licenseNumber, password, confirmPassword, panNo, gstNo, file, 
            address1, city1, state1, country1, address2, city2, state2, country2, address3, city3, state3, country3 } = this.state;

    if (password !== confirmPassword) {
      Swal.fire("Error", "Passwords do not match!", "error");
      return;
    }

    try {
      this.setState({ loading: true });

      const formData = new FormData();
      formData.append("image", file); 
      formData.append("name", name);
      formData.append("email", email);
      formData.append("mobileNumber", mobileNumber);
      formData.append("licenseNumber", licenseNumber);
      formData.append("password", password);
      formData.append("confirmPassword", confirmPassword);
      formData.append("panNo", panNo);
      formData.append("gstNo", gstNo);
      formData.append("address1", address1);
      formData.append("city1", city1);
      formData.append("state1", state1);
      formData.append("country1", country1);
      formData.append("address2", address2 || "");
      formData.append("city2", city2 || "");
      formData.append("state2", state2 || "");
      formData.append("country2", country2 || "");
      formData.append("address3", address3 || "");
      formData.append("city3", city3 || "");
      formData.append("state3", state3 || "");
      formData.append("country3", country3 || "");

      const response = await axiosConfig.post('/pharma/pharma-register', formData);

      if (response.data.status === true || response.data.status === "success") {
        this.setState({ loading: false });

        let timerInterval;
        const { value: otpEntered } = await Swal.fire({
          title: "Verify Your Email",
          html: `OTP has been sent to <b>${email}</b> <br/> Expires in: <b id="timer" style="color:red">60</b> seconds`,
          input: "number",
          inputAttributes: { maxlength: 6, autofocus: true },
          inputPlaceholder: "Enter 6-digit OTP",
          showCancelButton: true,
          confirmButtonText: "Verify OTP",
          allowOutsideClick: false,
          didOpen: () => {
            let timeLeft = 60;
            const timerEl = Swal.getHtmlContainer().querySelector("#timer");
            timerInterval = setInterval(() => {
              timeLeft--;
              if (timerEl) timerEl.textContent = timeLeft;
              if (timeLeft <= 0) {
                clearInterval(timerInterval);
                Swal.showValidationMessage("OTP Expired. Please try again.");
                Swal.disableConfirmButton();
              }
            }, 1000);
          },
          willClose: () => clearInterval(timerInterval),
          inputValidator: (value) => {
            if (!value) return "Please enter the OTP!";
          }
        });

        if (otpEntered) {
          const verifyRes = await axiosConfig.post('/pharma/verify', {
            email: email,
            otp: otpEntered
          });

          if (verifyRes.data.status === true || verifyRes.data.status === "success") {
            Swal.fire({
              icon: "success",
              title: "Verified Successfully!",
              text: "Redirecting to Login Page...",
              timer: 2000,
              showConfirmButton: false
            });

            // Change 2: Redirection yahan se ho raha hai
            setTimeout(() => {
                this.props.history.push("/pages/login");
            }, 2000);

          } else {
            Swal.fire("Error", verifyRes.data.message || "Invalid OTP", "error");
          }
        }
      }
    } catch (error) {
      this.setState({ loading: false });
      Swal.fire("Registration Error", "Something went wrong. Possible duplicate email.", "error");
    }
  };

  render() {
    return (
      <CardBody className="pt-1">
        <div style={{ maxHeight: '70vh', overflowY: 'auto', paddingRight: '10px' }}>
          <Form onSubmit={this.handleSubmit}>
            <h5 className="mb-2">Pharma Registration</h5>
            <Row>
              <Col md="6">
                <FormGroup className="form-label-group">
                  <Input type="text" name="name" value={this.state.name} onChange={this.handleChange} required />
                  <Label>Pharmacy Name</Label>
                </FormGroup>
              </Col>
              <Col md="6">
                <FormGroup className="form-label-group">
                  <Input type="email" name="email" value={this.state.email} onChange={this.handleChange} required />
                  <Label>Email Address</Label>
                </FormGroup>
              </Col>
              <Col md="6">
                <FormGroup className="form-label-group">
                  <Input type="text" name="mobileNumber" value={this.state.mobileNumber} onChange={this.handleChange} required />
                  <Label>Mobile Number</Label>
                </FormGroup>
              </Col>
              <Col md="6">
                <FormGroup className="form-label-group">
                  <Input type="text" name="licenseNumber" value={this.state.licenseNumber} onChange={this.handleChange} required />
                  <Label>License Number</Label>
                </FormGroup>
              </Col>
            </Row>

          
            <Row>
              <Col md="6">
                <FormGroup className="form-label-group">
                  <Input type="text" name="address1" value={this.state.address1} onChange={this.handleChange} required />
                  <Label>Address 1</Label>
                </FormGroup>
              </Col>
              <Col md="2">
                <FormGroup className="form-label-group">
                  <Input type="text" name="city1" value={this.state.city1} onChange={this.handleChange} required />
                  <Label>City</Label>
                </FormGroup>
              </Col>
              <Col md="2">
                <FormGroup className="form-label-group">
                  <Input type="text" name="state1" value={this.state.state1} onChange={this.handleChange} required />
                  <Label>State</Label>
                </FormGroup>
              </Col>
              <Col md="2">
                <FormGroup className="form-label-group">
                  <Input type="text" name="country1" value={this.state.country1} onChange={this.handleChange} required />
                  <Label>Country</Label>
                </FormGroup>
              </Col>
            </Row>

            <Row>
              <Col md="6">
                <FormGroup className="form-label-group">
                  <Input type="text" name="panNo" value={this.state.panNo} onChange={this.handleChange} required />
                  <Label>PAN Card No.</Label>
                </FormGroup>
              </Col>
              <Col md="6">
                <FormGroup className="form-label-group">
                  <Input type="text" name="gstNo" value={this.state.gstNo} onChange={this.handleChange} required />
                  <Label>GST Number</Label>
                </FormGroup>
              </Col>
              <Col md="6">
                <FormGroup className="form-label-group">
                  <Input type="password" name="password" value={this.state.password} onChange={this.handleChange} required />
                  <Label>Password</Label>
                </FormGroup>
              </Col>
              <Col md="6">
                <FormGroup className="form-label-group">
                  <Input type="password" name="confirmPassword" value={this.state.confirmPassword} onChange={this.handleChange} required />
                  <Label>Confirm Password</Label>
                </FormGroup>
              </Col>
              <Col md="12">
                <FormGroup>
                  <Label>Upload License Image (Required)</Label>
                  <Input type="file" name="file" onChange={this.handleChange} required />
                </FormGroup>
              </Col>
            </Row>

            <FormGroup>
              <Checkbox
                color="primary"
                icon={<Check className="vx-icon" size={16} />}
                label="I accept the terms & conditions."
                defaultChecked={true}
              />
            </FormGroup>
            
            <div className="d-flex justify-content-between">
              <Button.Ripple color="primary" type="submit" disabled={this.state.loading}>
                {this.state.loading ? "Processing..." : "Register Now"}
              </Button.Ripple>
              <Link to="/pages/login" className="btn btn-outline-primary">Login Instead</Link>
            </div>
          </Form>
        </div>
      </CardBody>
    );
  }
}

const mapStateToProps = (state) => ({ values: state.auth.register });

// Change 3: withRouter se wrap kiya redirection fix karne ke liye
export default withRouter(connect(mapStateToProps, { signupWithJWT })(RegisterJWT));