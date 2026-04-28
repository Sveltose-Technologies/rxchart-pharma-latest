import React from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardBody,
  Row,
  Col,
  Nav,
  NavItem,
  // NavLink,
  TabContent,
  TabPane,
} from "reactstrap";
// import classnames from "classnames";
import RegisterFirebase from "./RegisterFirebase";
import RegisterAuth0 from "./RegisterAuth0";
import RegisterJWT from "./RegisterJWT";
import registerImg from "../../../../assets/img/pages/register.jpg";
import logo from '../../../../assets/img/logo/jeet.png.jpeg'
import "../../../../assets/scss/pages/authentication.scss";

class Register extends React.Component {
  state = {
    activeTab: "1",
  };
  toggle = (tab) => {
    if (this.state.activeTab !== tab) {
      this.setState({
        activeTab: tab,
      });
    }
  };
  render() {
    return (
      <Row className="m-0 justify-content-center">
        <Col
          sm="10"
          xl="10"
          lg="10"
          md="10"
          className="d-flex justify-content-center"
        >
          <Card className="bg-authentication rounded-0 mb-0 w-100">
            <Row className="m-0">
              <Col
                lg="6"
                className="d-lg-block d-none text-center align-self-center px-1 py-0"
              >
                <img className="mr-1" src={registerImg} alt="registerImg" />
              </Col>
              <Col lg="6" md="12" className="p-0">
                <Card className="rounded-0 mb-0 p-2">
                <div className="logo-container mb-2">
                    <img
                      src={logo}
                      alt="Logo"
                      style={{ width: "130px", height: "100px", paddingLeft:"20px" }}
                    />
                  </div>
                  <CardHeader className="pb-1 pt-50">
                    <CardTitle>
                      <h4 className="mb-0">Create Account</h4>
                    </CardTitle>
                  </CardHeader>
                
                  <Nav tabs className="px-2">
                    <NavItem>
                      {/* <NavLink
                        className={classnames({
                          active: this.state.activeTab === "1"
                        })}
                        onClick={() => {
                          this.toggle("1")
                        }}
                      >
                        JWT
                      </NavLink> */}
                    </NavItem>
                    <NavItem>
                      {/* <NavLink
                        className={classnames({
                          active: this.state.activeTab === "2",
                        })}
                        onClick={() => {
                          this.toggle("2");
                        }}
                      >
                        Firebase
                      </NavLink> */}
                    </NavItem>
                    <NavItem>
                      {/* <NavLink
                        className={classnames({
                          active: this.state.activeTab === "3",
                        })}
                        onClick={() => {
                          this.toggle("3");
                        }}
                      >
                        Auth0
                      </NavLink> */}
                    </NavItem>
                  </Nav>
                  <CardBody className="pt-1 pb-50">
                    <TabContent activeTab={this.state.activeTab}>
                      <TabPane tabId="1">
                        <RegisterJWT />
                      </TabPane>
                      <TabPane tabId="2">
                        <RegisterFirebase />
                      </TabPane>
                      <TabPane tabId="3">
                        <RegisterAuth0 />
                      </TabPane>
                    </TabContent>
                  </CardBody>
                </Card>
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>
    );
  }
}
export default Register;
