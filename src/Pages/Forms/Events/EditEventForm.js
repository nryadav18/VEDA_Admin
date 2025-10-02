import React, { useState, useEffect } from 'react';
import { Col, Container, Row, Button, Modal, ModalBody, ModalFooter, ModalHeader, Form } from 'reactstrap';
// import Breadcrumbs from '../../components/Common/Breadcrumb';
import Breadcrumbs from '../../../components/Common/Breadcrumb';
import DataTable from 'react-data-table-component';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { result } from 'lodash';

const validationSchema = Yup.object({
    sno: Yup.number().required("S.No is required"),
    departmentName: Yup.string().required("Department is required"),
    eventName: Yup.string().required("Event Name is required"),
    registrationFee: Yup.string().required("Price is required"),
    eventOverview: Yup.string().required("Overview is required"),
    maxTeamSize: Yup.number().required("Team Size is required"),
    eventVenue: Yup.string().required("Venue is required"),
    rulesAndRegulations: Yup.array().of(Yup.string().required("Each regulation is required")).min(1, "At least one regulation is required"),
});

const EditEventForm = ({ isOpen, toggle, initialData, onSubmit,Invokeing }) => {
    const BaseUrl = process.env.REACT_APP_BASEURL;
    // console.log(initialData);
    const [eventOptions, seteventOptions] = useState({})
    const [boo , setboo] = useState(false);
    // console.log(Invokeing)
    useEffect( () => {
        (async() => {
            const Result = await axios.get(BaseUrl + "/api/get-all-events");
            // console.log(result.data);
            const groupedEvents = Result.reduce((acc, current) => {
                // If the department does not exist in the accumulator, create an entry
                if (!acc[current.departmentName]) {
                    acc[current.departmentName] = [];
                }
                // Add the event to the department's array
                acc[current.departmentName].push(current.eventName);
    
                return acc;
            }, {});
            seteventOptions(groupedEvents)
            console.log(groupedEvents);
        })();
    }, [boo])
    const formik = useFormik({
        initialValues: {
            sno: '',
            departmentName: '',
            eventName: '',
            registrationFee: '',
            eventOverview: '',
            maxTeamSize: '',
            eventVenue: '',
            rulesAndRegulations: [],
            extraTeamSize: "",
            extraAmountPerHead: ""
        },
        validationSchema,
        enableReinitialize: true,
        onSubmit: (values) => {
            // alert('test')
            Object.keys(values).forEach((key) => {
                console.log(`${key}: ${values[key]}` + "<br>");
            });
            onSubmit(values);
        },
    });

    useEffect(() => {
        if (initialData) {
            formik.setValues({
                sno: initialData.sno || '',
                departmentName: initialData.departmentName || '',
                eventName: initialData.eventName || '',
                registrationFee: initialData.registrationFee || '',
                eventOverview: initialData.eventOverview || '',
                maxTeamSize: initialData.maxTeamSize || '',
                eventVenue: initialData.eventVenue || '',
                rulesAndRegulations: initialData.rulesAndRegulations || [''],
                extraTeamSize: initialData.extraTeamSize || '',
                extraAmountPerHead: initialData.extraAmountPerHead || "",
                _id: initialData._id || ""
            });
        }
    }, [initialData]);

    const Updatedata = () => {
        console.log(formik.values);
        (async() => {
            await axios.put(BaseUrl + '/api/editing-event-by', formik.values)
            .then(res => {
                toast.success('Event Updated Successfully!', {
                    position: "top-right",
                    autoClose: 5000,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "light",
                    });
                    window.location.href  = "/vedaadmin/ViewEvents" // Close the modal
                
                setboo(true);
                console.log(res);
            })
            .catch(err =>{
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
            )
        })();
        
    }

    // const eventOptions1 = {
    //     Digi: [
    //         'Web Diseno',
    //         'Tech Talk',
    //         'Project Presentation',
    //         'Poster Presentation',
    //         'Paper Presentation',
    //         'Code Reto',
    //         'Digiquizzer'
    //     ],
    //     Electrendz: [
    //         'Poster Presentation',
    //         'Paper Presentation',
    //         'Project Expo',
    //         'Electrical Quiz -test Your Mind Power',
    //         'Electric Cross Word',
    //         'Just A Minute (JAM)',
    //         'Technical Treasure Hunt'
    //     ],
    //     Ignite: [
    //         'Poster Presentation',
    //         'Paper Presentation',
    //         'Project Presentation',
    //         'Contraptions',
    //         'Water rocket',
    //         'Engine Assembly and Disassembly',
    //         'Robo Race',
    //         'Technical Quiz',
    //         'Popsicle Bridge',
    //         'JAM'
    //     ],
    //     Spark: [
    //         'Poster Presentation',
    //         'Paper Presentation',
    //         'Technical Quiz',
    //         'Technical Treasure Hunt',
    //         'Technical Dumb Charades',
    //         'Circuit Debugging',
    //         'ECE Expo',
    //         'Tpeg (Technical photography from E-garbage)',
    //         'Technical Video Presentation',
    //         'Project Presentation'
    //     ],
    //     Petrospirit: [
    //         'Poster Presentation',
    //         'Paper Presentation',
    //         'Project Presentation',
    //         'Logo Identification'
    //     ],
    //     Krishi: [
    //         'Poster Presentation',
    //         'Paper Presentation',
    //         'Project Presentation',
    //         'Food and Agriculture Scavenger Hunt',
    //         'Technical Quiz'
    //     ],
    //     Opus: [
    //         'Poster Presentation',
    //         'Paper Presentation',
    //         'Technical Treasure Hunt',
    //         'Cadingo',
    //         'Bridge Design',
    //         'Levitate',
    //         'Project Expo',
    //         'Technical Quiz'
    //     ],
    //     Excavation: [
    //         'Poster Presentation',
    //         'Paper Presentation',
    //         'Model Presentation',
    //         'Technical Essay'
    //     ],
    //     Viveka: [
    //         'Poster Presentation',
    //         'Paper Presentation',
    //         'Ai Mastery Quiz',
    //         'Project/Product Presentation',
    //         'Coding Contest',
    //         'Aideathon',
    //         'Gaming Zone',
    //         'Tech Treasure Hunt(Have Some Fun)'
    //     ]
    // };

    return (
        <Modal isOpen={isOpen} toggle={toggle} centered style={{ maxWidth: '700px', width: '100%' }}>
            <ModalHeader className="bg-light p-3" toggle={toggle}>Edit Event</ModalHeader>
            <Form onSubmit={formik.handleSubmit} className="tablelist-form">
                <ModalBody>
                    <div style={{ padding: "0px 10px" }}>
                        <Row>
                            <Col lg="6" className="mb-3">
                                <label htmlFor="departmentName">Select Department:</label>
                                <select
                                    id="departmentName"
                                    name="departmentName"
                                    value={formik.values.departmentName}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    style={{ border: "1px solid black", color: "black", fontWeight: 500 }}
                                    className={`form-select ${formik.errors.departmentName && formik.touched.departmentName ? 'is-invalid' : ''}`}
                                >
                                    <option value="">Select Department</option>
                                    {Object.keys(eventOptions).map((dept) => (
                                        <option key={dept} value={dept}>
                                            {dept.charAt(0).toUpperCase() + dept.slice(1)}
                                        </option>
                                    ))}
                                </select>
                                {formik.errors.departmentName && formik.touched.departmentName && (
                                    <div className="invalid-feedback">{formik.errors.departmentName}</div>
                                )}
                            </Col>

                            <Col lg="6" className="mb-3">
                                <label htmlFor="eventName">Select Event:</label>
                                <select
                                    id="eventName"
                                    name="eventName"
                                    value={formik.values.eventName}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    style={{ border: "1px solid black", color: "black", fontWeight: 500 }}
                                    className={`form-select ${formik.errors.eventName && formik.touched.eventName ? 'is-invalid' : ''}`}
                                >
                                    <option value="">Select Event</option>
                                    {formik.values.departmentName && eventOptions[formik.values.departmentName].map((event, index) => (
                                        <option key={index} value={event}>
                                            {event}
                                        </option>
                                    ))}
                                </select>
                                {formik.errors.eventName && formik.touched.eventName && (
                                    <div className="invalid-feedback">{formik.errors.eventName}</div>
                                )}
                            </Col>

                            <Col lg="6">
                                <div className="mb-3">
                                    <label htmlFor="registrationFee">Registration Fee</label>
                                    <input
                                        type="text"
                                        id="registrationFee"
                                        name="registrationFee"
                                        value={formik.values.registrationFee}
                                        style={{ border: "1px solid black", color: "black", fontWeight: 500 }}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        className={`form-control ${formik.errors.registrationFee && formik.touched.registrationFee ? 'is-invalid' : ''}`}
                                    />
                                    {formik.errors.registrationFee && formik.touched.registrationFee && (
                                        <div className="invalid-feedback">{formik.errors.registrationFee}</div>
                                    )}
                                </div>
                            </Col>

                            <Col lg="6">
                                <div className="mb-3">
                                    <label htmlFor="maxTeamSize">Max Team Size</label>
                                    <input
                                        type="number"
                                        id="maxTeamSize"
                                        name="maxTeamSize"
                                        value={formik.values.maxTeamSize}
                                        style={{ border: "1px solid black", color: "black", fontWeight: 500 }}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        className={`form-control ${formik.errors.maxTeamSize && formik.touched.maxTeamSize ? 'is-invalid' : ''}`}
                                    />
                                    {formik.errors.maxTeamSize && formik.touched.maxTeamSize && (
                                        <div className="invalid-feedback">{formik.errors.maxTeamSize}</div>
                                    )}
                                </div>
                            </Col>
                            <Col lg="6">
                                <div className="mb-3">
                                    <label htmlFor="extraTeamSize">Extra Team Members</label>
                                    <input
                                        type="number"
                                        id="extraTeamSize"
                                        name="extraTeamSize"
                                        value={formik.values.extraTeamSize}
                                        style={{ border: "1px solid black", color: "black", fontWeight: 500 }}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        className={`form-control ${formik.errors.extraTeamSize && formik.touched.extraTeamSize ? 'is-invalid' : ''}`}
                                    />
                                    {formik.errors.extraTeamSize && formik.touched.extraTeamSize && (
                                        <div className="invalid-feedback">{formik.errors.extraTeamSize}</div>
                                    )}
                                </div>
                            </Col>
                            <Col lg="6">
                                <div className="mb-3">
                                    <label htmlFor="extraAmountPerHead">Extra Amount Per Head</label>
                                    <input
                                        type="number"
                                        id="extraAmountPerHead"
                                        name="extraAmountPerHead"
                                        value={formik.values.extraAmountPerHead}
                                        style={{ border: "1px solid black", color: "black", fontWeight: 500 }}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        className={`form-control ${formik.errors.extraAmountPerHead && formik.touched.extraAmountPerHead ? 'is-invalid' : ''}`}
                                    />
                                    {formik.errors.extraAmountPerHead && formik.touched.extraAmountPerHead && (
                                        <div className="invalid-feedback">{formik.errors.extraAmountPerHead}</div>
                                    )}
                                </div>
                            </Col>
                        </Row>

                        <div className="mb-3">
                            <label htmlFor="eventOverview">Overview:</label>
                            <textarea
                                id="eventOverview"
                                name="eventOverview"
                                value={formik.values.eventOverview}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                style={{ border: "1px solid black", color: "black", fontWeight: 500, minHeight: '100px' }}
                                className={`form-control ${formik.errors.eventOverview && formik.touched.eventOverview ? 'is-invalid' : ''}`}
                            />
                            {formik.errors.eventOverview && formik.touched.eventOverview && (
                                <div className="invalid-feedback">{formik.errors.eventOverview}</div>
                            )}
                        </div>

                        <div className="mb-3">
                            <label>Rules:</label>
                            {formik.values.rulesAndRegulations.map((regulation, index) => (
                                <div key={index} className="d-flex mb-2 align-items-center">
                                    <input
                                        type="text"
                                        name={`rulesAndRegulations[${index}]`}
                                        value={regulation}
                                        style={{ border: "1px solid black", color: "black", fontWeight: 500 }}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        className={`form-control me-2 ${formik.errors.rulesAndRegulations && formik.touched.rulesAndRegulations && formik.errors.rulesAndRegulations[index] ? 'is-invalid' : ''}`}
                                    />
                                    {formik.values.rulesAndRegulations.length > 1 && (
                                        <Button
                                            type="button"
                                            color="danger"
                                            onClick={() => {
                                                const updatedRules = [...formik.values.rulesAndRegulations];
                                                updatedRules.splice(index, 1);
                                                formik.setFieldValue('rulesAndRegulations', updatedRules);
                                            }}
                                        >
                                            Remove
                                        </Button>
                                    )}
                                    {formik.errors.rulesAndRegulations && formik.touched.rulesAndRegulations && formik.errors.rulesAndRegulations[index] && (
                                        <div className="invalid-feedback">{formik.errors.rulesAndRegulations[index]}</div>
                                    )}
                                </div>
                            ))}
                            <Button
                                type="button"
                                color="primary"
                                onClick={() =>
                                    formik.setFieldValue('rulesAndRegulations', [...formik.values.rulesAndRegulations, ''])
                                }
                            >
                                Add Regulation
                            </Button>
                        </div>

                        <div className="mb-3">
                            <label htmlFor="eventVenue">Venue</label>
                            <input
                                type="text"
                                id="eventVenue"
                                name="eventVenue"
                                value={formik.values.eventVenue}
                                style={{ border: "1px solid black", color: "black", fontWeight: 500 }}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                className={`form-control ${formik.errors.eventVenue && formik.touched.eventVenue ? 'is-invalid' : ''}`}
                            />
                            {formik.errors.eventVenue && formik.touched.eventVenue && (
                                <div className="invalid-feedback">{formik.errors.eventVenue}</div>
                            )}
                        </div>
                    </div>
                </ModalBody>
                <ModalFooter>
                    <Button type="button" color="light" onClick={toggle}>Cancel</Button>
                    <Button type="submit" color="primary" onClick={Updatedata}>Save Changes</Button>
                </ModalFooter>
                <ToastContainer />
            </Form>
        </Modal>
    );
};

export default EditEventForm;