// import React from "react";
// import { Link } from "react-router-dom";
// import { CardBody, FormGroup, Form, Input, Button, Label, Row, Col } from "reactstrap";
// import Checkbox from "../../../../components/@vuexy/checkbox/CheckboxesVuexy";
// import { Mail, Lock, Check } from "react-feather";
// import { loginWithJWT } from "../../../../redux/actions/auth/loginActions";
// import { connect } from "react-redux";
// import axios from "axios";
// import { Route } from "react-router-dom";
// import swal from "sweetalert";
// import { Token } from "prismjs";
// import Swal from 'sweetalert2';
// import axiosConfig from "../../../../axiosConfig";
// import logo from '../../../../assets/img/logo/jeet.png.jpeg'
// import { NavLink } from "react-router-dom/cjs/react-router-dom.min";
// class LoginJWT extends React.Component {
//   constructor(props) {
//     super(props);
//     this.state = {
//       email: '',
//       password: ''
//     };
//   }
//   handleChange = (e) => {
//     this.setState({
//       [e.target.name]: e.target.value
//     });
//   }
//   handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const response = await axiosConfig.post('/pharma/pharma-login', {
//         email: this.state.email,
//         password: this.state.password
//       });
   
//       console.log(response.data);
//       localStorage.setItem("ad-token", response.data.user.token);
//       localStorage.setItem("userData", JSON.stringify(response.data.user));
//       Swal.fire({
//         icon: 'success',
//         title: 'Success!',
//         text: 'Log In successfully.',
//         confirmButtonColor: '#3085d6',
//         confirmButtonText: 'OK'
//       }).then(() => {
       
      
//         window.location.replace("/");
     
//     });
//     } catch (error) {
   
//       Swal.fire({
//         icon: 'error',
//         title: 'Oops...',
//         text: 'Something went wrong! Please try again later.'
//       });
//     }
//   }

  
//   render() {
//     return (
//       <React.Fragment>
//       <CardBody className="pt-1">
//       <div className="logo-container mb-2">
//             <img
//               src={logo}
//               alt="Logo"
//               style={{ width: "190px", height: "120px", paddingLeft: "90px",marginBottom:"20px" }}
//             />
//           </div>
//         <Form onSubmit={this.handleSubmit}>
//           <FormGroup className="form-label-group position-relative has-icon-left">
//             <Input
//             type="email"
//             name="email"
//             placeholder="Email"
//             value={this.state.email}
//             onChange={this.handleChange}
//             required
//             />
//             <div className="form-control-position">
//               <Mail size={15} />
//             </div>
//             <Label>Email </Label>
//           </FormGroup>
//           <FormGroup className="form-label-group position-relative has-icon-left">
//             <Input
//             type="password"
//             name="password"
//             placeholder="Password"
//             value={this.state.password}
//             onChange={this.handleChange}
//             required
//             />
//             <div className="form-control-position">
//               <Lock size={15} />
//             </div>
//             <Label>Password</Label>
//           </FormGroup>
//           <FormGroup className="d-flex justify-content-between align-items-center">
//             <Checkbox
//               color="primary"
//               icon={<Check className="vx-icon" size={16} />}
//               label="Remember me"
//               defaultChecked={false}
//               onChange={this.handleRemember}
//               required
//             />
//             <div className="float-right">
//               <Link to="/pages/forgot-password">Forgot Password?</Link>
//             </div>
//           </FormGroup>
//          <Row>
//          <Col lg='5' xl='5' md='5' xs='12'>
//          <Route
//               render={({ history }) => (
//                 <Button.Ripple color="primary" type="submit" style={{ width: '8.5rem' }}>
//                   Login
//                 </Button.Ripple>
//               )}
//             />
//           </Col>
//           <Col lg='7' xl='7' md='7' xs='12'>
//           <div className="mt-2">

//           <Link to={'/pages/register'}>

//            New User Register Here..

//           </Link>
//         </div>
//           </Col>
//          </Row>
        

//         </Form>

//       </CardBody>
//     </React.Fragment>
//     );
//   }
// }
// const mapStateToProps = (state) => {
//   return {
//     values: state.auth.login,
//   };
// };
// export default connect(mapStateToProps, { loginWithJWT })(LoginJWT);



import React from "react";
import { Link } from "react-router-dom";
import { CardBody, FormGroup, Form, Input, Button, Label, Row, Col } from "reactstrap";
import { Mail, Lock, Check } from "react-feather";
import Swal from "sweetalert2";
import axiosConfig from "../../../../axiosConfig";
import logo from "../../../../assets/img/logo/jeet.png.jpeg";
import Checkbox from "../../../../components/@vuexy/checkbox/CheckboxesVuexy";

class LoginJWT extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      isForgotPass: false,
      step: 1, 
      email: "",
      password: "",
      otp: "",
      userId: "", 
      confirmPassword: "",
      timer: 60,
      loading: false,
    };
    this.timerInterval = null;
  }

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  startTimer = () => {
    if (this.timerInterval) clearInterval(this.timerInterval);
    this.setState({ timer: 60 });
    this.timerInterval = setInterval(() => {
      if (this.state.timer <= 0) {
        clearInterval(this.timerInterval);
      } else {
        this.setState({ timer: this.state.timer - 1 });
      }
    }, 1000);
  };

  // --- 1. Login Logic ---
  handleLogin = async (e) => {
    e.preventDefault();
    this.setState({ loading: true });
    try {
      const res = await axiosConfig.post("/pharma/pharma-login", {
        email: this.state.email,
        password: this.state.password,
      });

      if (res.data?.user?.token || res.data?.token) {
        const userData = res.data.user || res.data;
        localStorage.setItem("ad-token", userData.token);
        localStorage.setItem("userData", JSON.stringify(userData));
        Swal.fire({ icon: "success", title: "Login Success", timer: 1500, showConfirmButton: false });
        window.location.replace("/");
      }
    } catch (error) {
      this.setState({ loading: false });
      Swal.fire("Error", "Login failed. Check your email/password.", "error");
    }
  };

  // --- 2. Forgot Password Step 1: Send OTP ---
  handleSendOtp = async (e) => {
    e.preventDefault();
    this.setState({ loading: true });
    try {
      const res = await axiosConfig.post("/pharma/reset-password", {
        email: this.state.email.trim(),
      });

      // AAPKE JSON KE HISAAB SE: res.data.admin._id
      const id = res.data.admin?._id || res.data.doctor?._id || res.data.user?._id;

      if (id) {
        this.setState({ step: 2, userId: id, loading: false });
        this.startTimer();
        Swal.fire("Success", "OTP sent to your email", "success");
      } else {
        this.setState({ loading: false });
        Swal.fire("Error", "User ID not found in server response", "error");
      }
    } catch (err) {
      this.setState({ loading: false });
      Swal.fire("Error", "Email not registered", "error");
    }
  };

  // --- 3. Forgot Password Step 2: Verify OTP ---
  handleVerifyOtp = async (e) => {
    e.preventDefault();
    this.setState({ loading: true });
    try {
      const res = await axiosConfig.post("/pharma/reset-password-verify", {
        email: this.state.email.trim(),
        otp: this.state.otp,
      });
      if (res.data.status) {
        this.setState({ step: 3, loading: false });
        clearInterval(this.timerInterval);
        Swal.fire("Verified", "OTP Matched! Set your new password.", "success");
      } else {
        this.setState({ loading: false });
        Swal.fire("Error", "Invalid OTP", "error");
      }
    } catch (err) {
      this.setState({ loading: false });
      Swal.fire("Error", "OTP verification failed", "error");
    }
  };

  // --- 4. Forgot Password Step 3: Update Password ---
  handleResetPassword = async (e) => {
    e.preventDefault();
    const { password, confirmPassword, userId } = this.state;

    if (password !== confirmPassword) {
      Swal.fire("Error", "Passwords do not match", "error");
      return;
    }

    this.setState({ loading: true });
    try {
      const res = await axiosConfig.put(`/pharma/update-password/${userId}`, {
        password: password,
        confirmPassword: confirmPassword,
      });

      if (res.data.status) {
        this.setState({ loading: false });
        Swal.fire({
          icon: "success",
          title: "Password Updated!",
          text: "You can now login with your new password.",
          confirmButtonText: "Go to Login"
        }).then(() => {
          this.setState({ isForgotPass: false, step: 1, email: "", password: "", otp: "" });
        });
      }
    } catch (err) {
      this.setState({ loading: false });
      Swal.fire("Error", "Failed to update password. Try again.", "error");
    }
  };

  render() {
    const { isForgotPass, step, email, password, otp, confirmPassword, timer, loading } = this.state;

    return (
      <React.Fragment>
        <CardBody className="pt-1">
          <div className="logo-container mb-2 text-center">
            <img src={logo} alt="Logo" style={{ width: "150px" }} />
          </div>

          <h4 className="text-center mb-2 font-weight-bold">
            {!isForgotPass ? "Pharma Login" : `Reset Password (Step ${step}/3)`}
          </h4>

          {!isForgotPass ? (
            <Form onSubmit={this.handleLogin}>
              <FormGroup>
                <Label>Email</Label>
                <div className="position-relative has-icon-left">
                  <Input type="email" name="email" placeholder="Email" value={email} onChange={this.handleChange} required />
                  <div className="form-control-position"><Mail size={15} /></div>
                </div>
              </FormGroup>
              <FormGroup>
                <Label>Password</Label>
                <div className="position-relative has-icon-left">
                  <Input type="password" name="password" placeholder="Password" value={password} onChange={this.handleChange} required />
                  <div className="form-control-position"><Lock size={15} /></div>
                </div>
              </FormGroup>
              <div className="d-flex justify-content-between mb-1">
                <Checkbox color="primary" label="Remember me" />
                <span className="text-primary font-weight-bold" style={{ cursor: "pointer" }} 
                      onClick={() => this.setState({ isForgotPass: true, step: 1 })}>
                  Forgot Password?
                </span>
              </div>
              <Row>
                <Col md="6"><Button color="primary" type="submit" block disabled={loading}>{loading ? "..." : "Login"}</Button></Col>
                <Col md="6"><Link to="/pages/register" className="btn btn-outline-primary btn-block">Register</Link></Col>
              </Row>
            </Form>
          ) : (
            <div>
              {/* STEP 1: EMAIL INPUT */}
              {step === 1 && (
                <Form onSubmit={this.handleSendOtp}>
                  <FormGroup>
                    <Label>Registered Email</Label>
                    <Input type="email" name="email" value={email} onChange={this.handleChange} required placeholder="Enter your email" />
                  </FormGroup>
                  <Button color="primary" block disabled={loading}>{loading ? "Sending..." : "Get OTP"}</Button>
                </Form>
              )}

              {/* STEP 2: OTP INPUT */}
              {step === 2 && (
                <Form onSubmit={this.handleVerifyOtp}>
                  <FormGroup>
                    <Label>Enter 6-digit OTP</Label>
                    <Input type="number" name="otp" value={otp} onChange={this.handleChange} required placeholder="000000" />
                  </FormGroup>
                  <p className="text-center text-danger font-weight-bold">Time left: {timer}s</p>
                  <Button color="primary" block disabled={loading}>Verify OTP</Button>
                </Form>
              )}

              {/* STEP 3: NEW PASSWORD INPUT */}
              {step === 3 && (
                <Form onSubmit={this.handleResetPassword}>
                  <FormGroup>
                    <Label>New Password</Label>
                    <Input type="password" name="password" value={password} onChange={this.handleChange} required placeholder="New Password" />
                  </FormGroup>
                  <FormGroup>
                    <Label>Confirm Password</Label>
                    <Input type="password" name="confirmPassword" value={confirmPassword} onChange={this.handleChange} required placeholder="Confirm Password" />
                  </FormGroup>
                  <Button color="success" block disabled={loading}>{loading ? "Updating..." : "Update Password"}</Button>
                </Form>
              )}

              <div className="text-center mt-2">
                <span className="text-muted" style={{ cursor: "pointer" }} 
                      onClick={() => this.setState({ isForgotPass: false, step: 1 })}>
                  ← Back to Login
                </span>
              </div>
            </div>
          )}
        </CardBody>
      </React.Fragment>
    );
  }
}

export default LoginJWT;