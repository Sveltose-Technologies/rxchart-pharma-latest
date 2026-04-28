import React from "react";
import Swal from "sweetalert2";
import {
  Row,
  Col,
  Button,
  Form,
  Label,
  Input,
  Card,
  CardBody,
  CardHeader,
  CardTitle,
  Badge,
} from "reactstrap";
import {
  User,
  Mail,
  Phone,
  CreditCard,
  FileText,
  MapPin,
  CheckCircle,
  XCircle,
  DollarSign,
  Shield, // ShieldCheck की जगह Shield का उपयोग किया गया है
} from "react-feather";
import Breadcrumbs from "../components/@vuexy/breadCrumbs/BreadCrumb";
import axiosConfig from "../axiosConfig";
import "../assets/scss/pages/users-profile.scss";

class Editprofile extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      file: "",
      name: "",
      email: "",
      mobileNumber: "",
      licenseNumber: "",
      panNo: "",
      gstNo: "",
      address1: "",
      city1: "",
      state1: "",
      country1: "",
      earning: 0,
      isVerified: false,
      status: "",
      data: {},
      loading: true,
    };
  }

  componentDidMount() {
    this.getUserData();
  }

  getUserData = () => {
    const user = JSON.parse(localStorage.getItem("userData"));
    if (user?._id) {
      axiosConfig
        .get(`/pharma/pharma-by-id/${user._id}`)
        .then((response) => {
          const pharma = response.data.Pharma;
          this.setState({
            data: pharma,
            ...pharma, // डेटा को स्टेट में सिंक करना
            loading: false,
          });
        })
        .catch((error) => {
          console.error("Error fetching data", error);
          this.setState({ loading: false });
        });
    }
  };

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  handleChangeFile = (e) => {
    this.setState({ file: e.target.files[0] });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("userData"));
    const formData = new FormData();

    const fieldsToUpdate = [
      "name",
      "mobileNumber",
      "licenseNumber",
      "panNo",
      "gstNo",
      "address1",
      "city1",
      "state1",
      "country1",
    ];

    fieldsToUpdate.forEach((key) => {
      formData.append(key, this.state[key] || "");
    });

    if (this.state.file) {
      formData.append("image", this.state.file);
    }

    axiosConfig
      .put(`/pharma/edit-profile-pharma/${user?._id}`, formData)
      .then((response) => {
        Swal.fire({
          icon: "success",
          title: "Profile Updated",
          text: response.data.message || "Successfully updated!",
          timer: 2000,
        });
        this.getUserData();
      })
      .catch((error) => {
        Swal.fire("Error", "Something went wrong", "error");
      });
  };

  render() {
    const { data } = this.state;
    const baseURL = axiosConfig.defaults.baseURL;

    return (
      <React.Fragment>
        <Breadcrumbs
          breadCrumbTitle="Account Settings"
          breadCrumbParent="Pharma"
          breadCrumbActive="Edit Profile"
        />
        <div id="user-profile" className="p-1">
          <Row>
            {/* Left Column: Profile Card */}
            <Col lg="4" md="5">
              <Card className="profile-card-left border-0 shadow-sm overflow-hidden">
                <CardBody className="text-center">
                  <div className="avatar-wrapper position-relative d-inline-block mb-2">
                    <img
                      src={
                        data?.image
                          ? `${baseURL}Images/${data.image}`
                          : "https://via.placeholder.com/150"
                      }
                      alt="profile"
                      className="rounded-circle border-primary border-3 shadow"
                      style={{
                        width: "150px",
                        height: "150px",
                        objectFit: "cover",
                      }}
                    />
                    <Badge
                      color={data?.status === "Active" ? "success" : "danger"}
                      className="position-absolute border-2 border-white"
                      style={{ bottom: "10px", right: "10px", padding: "5px" }}
                    >
                      {data?.status === "Active" ? (
                        <CheckCircle size={14} />
                      ) : (
                        <XCircle size={14} />
                      )}{" "}
                      {data?.status || "N/A"}
                    </Badge>
                  </div>
                  <h4 className="font-weight-bold mb-0">{data?.name}</h4>
                  <p className="text-muted small">{data?.email}</p>

                  {/* Verification Status */}
                  {/* <div className="mb-2">
                    {data?.isVerified ? (
                      <Badge color="light-success" className="text-success">
                        <Shield size={14} className="mr-50" /> Verified Pharma
                      </Badge>
                    ) : (
                      <Badge color="light-warning" className="text-warning">
                        Not Verified
                      </Badge>
                    )}
                  </div> */}

                  <hr />

                  {/* Stats / Earnings */}
                  {/* <div className="d-flex justify-content-around mb-2">
                    <div className="text-center">
                      <p className="text-muted mb-0 small">Total Earnings</p>
                      <h5
                        className={`font-weight-bold ${
                          data?.earning < 0 ? "text-danger" : "text-success"
                        }`}
                      >
                        <DollarSign size={16} /> {data?.earning || 0}
                      </h5>
                    </div>
                  </div> */}

                  <div className="text-left px-2 mt-2">
                    <p className="mb-1 small text-dark">
                      <Phone size={14} className="mr-1 text-primary" />
                      <strong>Phone:</strong> {data?.mobileNumber}
                    </p>
                    <p className="mb-1 small text-dark">
                      <CreditCard size={14} className="mr-1 text-primary" />
                      <strong>License:</strong> {data?.licenseNumber}
                    </p>
                    <p className="mb-1 small text-dark">
                      <FileText size={14} className="mr-1 text-primary" />
                      <strong>PAN:</strong> {data?.panNo}
                    </p>
                  </div>
                </CardBody>
              </Card>
            </Col>

            {/* Right Column: Edit Form */}
            <Col lg="8" md="7">
              <Card className="border-0 shadow-sm">
                <CardHeader className="border-bottom bg-transparent">
                  <CardTitle tag="h4" className="text-primary">
                    <User size={20} className="mr-1" /> General Settings
                  </CardTitle>
                </CardHeader>
                <CardBody className="pt-2">
                  <Form onSubmit={this.handleSubmit}>
                    <Row>
                      <Col md="6" className="mb-1">
                        <Label className="font-weight-bold">Pharma Name</Label>
                        <Input
                          type="text"
                          name="name"
                          value={this.state.name || ""}
                          onChange={this.handleChange}
                        />
                      </Col>
                      <Col md="6" className="mb-1">
                        <Label className="font-weight-bold">
                          Mobile Number
                        </Label>
                        <Input
                          type="text"
                          name="mobileNumber"
                          value={this.state.mobileNumber || ""}
                          onChange={this.handleChange}
                        />
                      </Col>
                      <Col md="6" className="mb-1">
                        <Label className="font-weight-bold">
                          License Number
                        </Label>
                        <Input
                          type="text"
                          name="licenseNumber"
                          value={this.state.licenseNumber || ""}
                          onChange={this.handleChange}
                        />
                      </Col>
                      <Col md="6" className="mb-1">
                        <Label className="font-weight-bold">PAN Number</Label>
                        <Input
                          type="text"
                          name="panNo"
                          value={this.state.panNo || ""}
                          onChange={this.handleChange}
                        />
                      </Col>
                      <Col md="6" className="mb-1">
                        <Label className="font-weight-bold">GST Number</Label>
                        <Input
                          type="text"
                          name="gstNo"
                          value={this.state.gstNo || ""}
                          onChange={this.handleChange}
                        />
                      </Col>
                      <Col md="6" className="mb-1">
                        <Label className="font-weight-bold">
                          Profile Photo
                        </Label>
                        <Input type="file" onChange={this.handleChangeFile} />
                      </Col>
                    </Row>

                    <h5 className="mt-2 mb-2 border-bottom pb-1 text-primary">
                      <MapPin size={18} className="mr-1" /> Address Information
                    </h5>
                    <Row>
                      <Col md="12" className="mb-1">
                        <Label>Street Address</Label>
                        <Input
                          type="text"
                          name="address1"
                          value={this.state.address1 || ""}
                          onChange={this.handleChange}
                        />
                      </Col>
                      <Col md="4" className="mb-1">
                        <Label>City</Label>
                        <Input
                          type="text"
                          name="city1"
                          value={this.state.city1 || ""}
                          onChange={this.handleChange}
                        />
                      </Col>
                      <Col md="4" className="mb-1">
                        <Label>State</Label>
                        <Input
                          type="text"
                          name="state1"
                          value={this.state.state1 || ""}
                          onChange={this.handleChange}
                        />
                      </Col>
                      <Col md="4" className="mb-1">
                        <Label>Country</Label>
                        <Input
                          type="text"
                          name="country1"
                          value={this.state.country1 || ""}
                          onChange={this.handleChange}
                        />
                      </Col>
                    </Row>

                    <div className="d-flex justify-content-end mt-2">
                      <Button
                        color="primary"
                        type="submit"
                        className="px-3 shadow"
                      >
                        Save Changes
                      </Button>
                    </div>
                  </Form>
                </CardBody>
              </Card>
            </Col>
          </Row>
        </div>
      </React.Fragment>
    );
  }
}

export default Editprofile;
