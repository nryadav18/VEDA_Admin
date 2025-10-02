import React, { useEffect,useState } from "react";
import {
  Row,
  Col,
  Card,
  CardBody,
  FormGroup,
  Button,
  Label,
  Input,
  Container,
  FormFeedback,
  Form,
} from "reactstrap";
import * as Yup from "yup";
import { useFormik } from "formik";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import "../../cardUpdate.css";
import axios from "axios";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const FormValidations = ({ onFormSubmit }) => {
  document.title = "Admin Portal";
  const BaseUrl = process.env.REACT_APP_BASEURL;

  // Department options
  const [departmentOptions,setdepartmentOptions] = useState([
    { value: "", label: "Select Department" },
    { value: "CSE", label: "CSE & IT" },
    { value: "ECE", label: "ECE" },
    { value: "AIML", label: "AIML, IOT & DS" },
    { value: "PETROLEUM", label: "PETROLEUM" },
    { value: "MINING", label: "MINING" },
    { value: "EEE", label: "EEE" },
    { value: "MECHANICAL", label: "MECHANICAL" },
    { value: "AGRICULTURE", label: "AGRICULTURE" },
    { value: "CIVIL", label: "CIVIL" },
  ]);
  useEffect(() => {
    (() => {
      axios.get(BaseUrl + "/api/get-unique-departments")
    .then(res => {
      var ar = [{ value: "", label: "Select Department" }]
      res.map(ele => {
        ar.push({value:ele, label:ele})
      })
      setdepartmentOptions(ar)
    })
    .catch(err => {
      console.log(err)
    })
    })();
  },[])
  // Initialize form validation
  const validation = useFormik({
    enableReinitialize: true,

    initialValues: {
      eventName: "",
      price: "",
      overview: "",
      regulations: [""],
      maxTeamSize: "",
      venue: "",
      department: "",
      extraTeamSize: "", // New field
      extraAmountPerHead: "",
    },

    validationSchema: Yup.object({
      eventName: Yup.string().required("Please Enter the Event Name"),
      price: Yup.number()
        .typeError("Please enter a valid number")
        .required("Please Enter the Price"),
      teamType: Yup.string().required("Please Select the Team Type"),
      overview: Yup.string().required("Please Enter an Overview"),
      regulations: Yup.array().of(
        Yup.string().required("Please Enter the Regulation")
      ),
      maxTeamSize: Yup.number()
        .typeError("Please enter a valid number")
        .required("Please Enter the Maximum Team Size"),
      venue: Yup.string().required("Please Enter the Venue"),
      department: Yup.string().required("Please Select a Department"),
      extraTeamSize: Yup.number() // Validation for new field
        .typeError("Please enter a valid number")
        .required("Please Enter Extra Team Size"),
      extraAmountPerHead: Yup.number() // Validation for new field
        .typeError("Please enter a valid number")
        .required("Please Enter Extra Amount Per Head"),
    }),

    onSubmit: (values) => {
      console.log("Form submitted successfully");
      console.log("Form values:", values);

      if (onFormSubmit) {
        onFormSubmit(values);
      } else {
        console.warn("onFormSubmit prop is not provided");
      }
    },
  });

  const addRegulation = () => {
    validation.setFieldValue("regulations", [
      ...validation.values.regulations,
      "",
    ]);
  };

  const removeRegulation = (index) => {
    const updatedRegulations = validation.values.regulations.filter(
      (reg, idx) => idx !== index
    );
    validation.setFieldValue("regulations", updatedRegulations);
  };

  return (
    <React.Fragment>
      <div className="page-content">
        <Container fluid={true}>
          <Breadcrumbs title="BRANCH - EVENTS" breadcrumbItem="Add Event Form" />
          <Row>
            <Col className="cardBodyParent">
              <Card className="cardBody">
                <CardBody>
                  <h4 className="card-title">Add Event Form</h4>
                  <p className="card-title-desc">
                    Please Provide Valid Details.
                  </p>
                  <Form
                    className="needs-validation"
                    onSubmit={async (e) => {
                      e.preventDefault();
                      const FinalData = {
                        departmentName: validation.values.department,
                        eventName: validation.values.eventName,
                        eventOverview: validation.values.overview,
                        rulesAndRegulations: validation.values.regulations,
                        eventVenue: validation.values.venue,
                        registrationFee: validation.values.price,
                        maxTeamSize: validation.values.maxTeamSize,
                        extraTeamSize: validation.values.extraTeamSize,
                        extraAmountPerHead:
                          validation.values.extraAmountPerHead,
                        createdBy: "User",
                        createdAt: new Date(),
                        updatedAt: new Date(),
                      };
                      try {
                        const res = await axios.post(
                          BaseUrl + "/add-event",
                          FinalData
                        );
                        if(res){
                          toast.success('Event Added Successfully!', {
                            position: "top-right",
                            autoClose: 5000,
                            hideProgressBar: false,
                            closeOnClick: true,
                            pauseOnHover: true,
                            draggable: true,
                            progress: undefined,
                            theme: "light",
                            });
                        setTimeout(() => {
                            window.location.reload()
                        }, 2000);
                        }

                        console.log("Department data added successfully", res);
                      } catch (err) {
                        toast.error('Error Occured!', {
                          position: "top-right",
                          autoClose: 5000,
                          hideProgressBar: false,
                          closeOnClick: true,
                          pauseOnHover: true,
                          draggable: true,
                          progress: undefined,
                          theme: "light",
                          });
                        console.log(err)
                      }
                      validation.handleSubmit();
                    }}
                  >
                    <Row>
                      <FormGroup className="mb-3">
                        <Label htmlFor="validationDepartment">Department</Label>
                        <Input
                          type="select"
                          name="department"
                          className="form-control"
                          id="validationDepartment"
                          onChange={validation.handleChange}
                          onBlur={validation.handleBlur}
                          value={validation.values.department || ""}
                          invalid={
                            validation.touched.department &&
                            Boolean(validation.errors.department)
                          }
                        >
                          {departmentOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </Input>
                        {validation.touched.department &&
                        validation.errors.department ? (
                          <FormFeedback type="invalid">
                            {validation.errors.department}
                          </FormFeedback>
                        ) : null}
                      </FormGroup>
                    </Row>
                    <Row>
                      <Col md="6">
                        <FormGroup className="mb-3">
                          <Label htmlFor="validationEventName">
                            Event Name
                          </Label>
                          <Input
                            name="eventName"
                            placeholder="Event Name"
                            type="text"
                            className="form-control"
                            id="validationEventName"
                            onChange={validation.handleChange}
                            onBlur={validation.handleBlur}
                            value={validation.values.eventName || ""}
                            invalid={
                              validation.touched.eventName &&
                              validation.errors.eventName
                                ? true
                                : false
                            }
                          />
                          {validation.touched.eventName &&
                          validation.errors.eventName ? (
                            <FormFeedback type="invalid">
                              {validation.errors.eventName}
                            </FormFeedback>
                          ) : null}
                        </FormGroup>
                      </Col>
                      <Col md="6">
                        <FormGroup className="mb-3">
                          <Label htmlFor="validationPrice">Price</Label>
                          <Input
                            name="price"
                            placeholder="Price"
                            type="number"
                            className="form-control"
                            id="validationPrice"
                            onChange={validation.handleChange}
                            onBlur={validation.handleBlur}
                            value={validation.values.price || ""}
                            invalid={
                              validation.touched.price &&
                              validation.errors.price
                                ? true
                                : false
                            }
                          />
                          {validation.touched.price &&
                          validation.errors.price ? (
                            <FormFeedback type="invalid">
                              {validation.errors.price}
                            </FormFeedback>
                          ) : null}
                        </FormGroup>
                      </Col>
                    </Row>
                    <Row>
                      <Col md="6">
                        <FormGroup className="mb-3">
                          <Label htmlFor="validationMaxTeamSize">
                            Max Team Size
                          </Label>
                          <Input
                            name="maxTeamSize"
                            placeholder="Maximum Team Size"
                            type="number"
                            className="form-control"
                            id="validationMaxTeamSize"
                            onChange={validation.handleChange}
                            onBlur={validation.handleBlur}
                            value={validation.values.maxTeamSize || ""}
                            invalid={
                              validation.touched.maxTeamSize &&
                              validation.errors.maxTeamSize
                                ? true
                                : false
                            }
                          />
                          {validation.touched.maxTeamSize &&
                          validation.errors.maxTeamSize ? (
                            <FormFeedback type="invalid">
                              {validation.errors.maxTeamSize}
                            </FormFeedback>
                          ) : null}
                        </FormGroup>
                      </Col>
                      <Col md="6">
                        <FormGroup className="mb-3">
                          <Label htmlFor="validationVenue">Venue</Label>
                          <Input
                            name="venue"
                            placeholder="Venue"
                            type="text"
                            className="form-control"
                            id="validationVenue"
                            onChange={validation.handleChange}
                            onBlur={validation.handleBlur}
                            value={validation.values.venue || ""}
                            invalid={
                              validation.touched.venue &&
                              validation.errors.venue
                                ? true
                                : false
                            }
                          />
                          {validation.touched.venue &&
                          validation.errors.venue ? (
                            <FormFeedback type="invalid">
                              {validation.errors.venue}
                            </FormFeedback>
                          ) : null}
                        </FormGroup>
                      </Col>
                    </Row>
                    
                    {/* New Fields for Extra Team Size and Extra Amount Per Head */}
                    <Row>
                      <Col md="6">
                        <FormGroup className="mb-3">
                          <Label htmlFor="validationExtraTeamSize">
                            Extra Team Size
                          </Label>
                          <Input
                            name="extraTeamSize"
                            placeholder="Extra Team Size"
                            type="number"
                            className="form-control"
                            id="validationExtraTeamSize"
                            onChange={validation.handleChange}
                            onBlur={validation.handleBlur}
                            value={validation.values.extraTeamSize || ""}
                            invalid={
                              validation.touched.extraTeamSize &&
                              validation.errors.extraTeamSize
                                ? true
                                : false
                            }
                          />
                          {validation.touched.extraTeamSize &&
                          validation.errors.extraTeamSize ? (
                            <FormFeedback type="invalid">
                              {validation.errors.extraTeamSize}
                            </FormFeedback>
                          ) : null}
                        </FormGroup>
                      </Col>
                      <Col md="6">
                        <FormGroup className="mb-3">
                          <Label htmlFor="validationExtraAmountPerHead">
                            Extra Amount Per Head
                          </Label>
                          <Input
                            name="extraAmountPerHead"
                            placeholder="Extra Amount Per Head"
                            type="number"
                            className="form-control"
                            id="validationExtraAmountPerHead"
                            onChange={validation.handleChange}
                            onBlur={validation.handleBlur}
                            value={validation.values.extraAmountPerHead || ""}
                            invalid={
                              validation.touched.extraAmountPerHead &&
                              validation.errors.extraAmountPerHead
                                ? true
                                : false
                            }
                          />
                          {validation.touched.extraAmountPerHead &&
                          validation.errors.extraAmountPerHead ? (
                            <FormFeedback type="invalid">
                              {validation.errors.extraAmountPerHead}
                            </FormFeedback>
                          ) : null}
                        </FormGroup>
                      </Col>
                    </Row>
                    <Row>
                      <FormGroup className="mb-3">
                        <Label htmlFor="validationOverview">Overview</Label>
                        <Input
                          type="textarea"
                          name="overview"
                          placeholder="Overview"
                          className="form-control"
                          id="validationOverview"
                          onChange={validation.handleChange}
                          onBlur={validation.handleBlur}
                          value={validation.values.overview || ""}
                          invalid={
                            validation.touched.overview &&
                            validation.errors.overview
                              ? true
                              : false
                          }
                        />
                        {validation.touched.overview &&
                        validation.errors.overview ? (
                          <FormFeedback type="invalid">
                            {validation.errors.overview}
                          </FormFeedback>
                        ) : null}
                      </FormGroup>
                    </Row>
                    
                    <Row>
                      <FormGroup className="mb-3">
                        <Label htmlFor="validationRegulation">
                          Rules (Enter the regulation in form of points.)
                        </Label>
                        {validation.values.regulations.map(
                          (regulation, index) => (
                            <div key={index} className="mb-2">
                              <div className="d-flex align-items-start">
                                <Input
                                  type="textarea"
                                  name={`regulations[${index}]`}
                                  placeholder={`Regulation ${index + 1}`}
                                  className={`form-control me-2 ${
                                    validation.touched.regulations &&
                                    validation.touched.regulations[index] &&
                                    validation.errors.regulations &&
                                    validation.errors.regulations[index]
                                      ? "is-invalid"
                                      : ""
                                  }`}
                                  onChange={validation.handleChange}
                                  onBlur={validation.handleBlur}
                                  value={validation.values.regulations[index]}
                                />
                                <Button
                                  color="danger"
                                  onClick={() => removeRegulation(index)}
                                  disabled={
                                    validation.values.regulations.length === 1
                                  }
                                >
                                  Remove
                                </Button>
                              </div>
                              {validation.touched.regulations &&
                              validation.touched.regulations[index] &&
                              validation.errors.regulations &&
                              validation.errors.regulations[index] ? (
                                <FormFeedback
                                  type="invalid"
                                  className="d-block"
                                >
                                  {validation.errors.regulations[index]}
                                </FormFeedback>
                              ) : null}
                            </div>
                          )
                        )}
                        <Button
                          color="secondary"
                          className="mt-2"
                          onClick={addRegulation}
                        >
                          Add Regulation
                        </Button>
                      </FormGroup>
                    </Row>

                    <Row className="mt-3">
                      <Col className="d-flex justify-content-end">
                        <Button color="primary" type="submit">
                          Submit
                        </Button>
                      </Col>
                    </Row>
                    <ToastContainer />
                  </Form>
                </CardBody>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </React.Fragment>
  );
};

export default FormValidations;
