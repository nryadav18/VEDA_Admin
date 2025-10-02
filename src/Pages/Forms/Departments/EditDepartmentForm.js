import React, { useState, useEffect } from 'react';
import { Button, Col, Modal, ModalBody, ModalFooter, ModalHeader, Form, Row } from 'reactstrap';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const validationSchema = Yup.object({
    departmentName: Yup.string().required("Please enter Department Name"),
    departmentTitle: Yup.string().required("Please enter Department Title"),
    departmentContent: Yup.string().required("Please enter Content"),
    departmentLogo: Yup.mixed(),
    departmentImage: Yup.mixed(),
});

const FormModal = ({ isOpen, toggle, initialData, onSubmit }) => {
    const BaseUrl = process.env.REACT_APP_BASEURL;
    const [image, setImage] = useState(null);
    const [image1, setImage1] = useState(null);

    const formik = useFormik({
        initialValues: {
            departmentName: initialData?.departmentName || '',
            departmentTitle: initialData?.departmentTitle || '',
            departmentContent: initialData?.departmentContent || '',
            departmentLogo: null,
            departmentImage: null,
        },
        validationSchema,
        enableReinitialize: true,
        onSubmit: async (values) => {
            const formData = new FormData();
            formData.append('departmentName', values.departmentName);
            formData.append('departmentTitle', values.departmentTitle);
            formData.append('departmentContent', values.departmentContent);
            if (image) formData.append('departmentLogo', image);
            if (image1) formData.append('departmentImage', image1);

            try {
                await axios.put(`${BaseUrl}/api/edit-department/${initialData.departmentName}`, formData, {
                    headers: {
                        'Content-Type': 'multipart/form-data'
                    }
                });
                toast.success('Department Updated Successfully!', {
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
                    toggle(); // Close the modal
                }, 2500);
                if (onSubmit) onSubmit(); // Trigger any additional action if needed
            } catch (error) {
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
                console.error('Error updating department data:', error);
            }
        }
    });

    useEffect(() => {
        if (initialData) {
            formik.setValues({
                departmentName: initialData.departmentName,
                departmentTitle: initialData.departmentTitle,
                departmentContent: initialData.departmentContent,
                departmentLogo: null, // We will handle this separately
                departmentImage: null, // We will handle this separately
            });
            setImage(null); // Clear any previously selected image
            setImage1(null); // Clear any previously selected image
        }
    }, [initialData]);

    const handleImageChange = (e) => {
        setImage(e.target.files[0]);
    };

    const handleImageChange1 = (e) => {
        setImage1(e.target.files[0]);
    };

    const getImageSrc = (fileName) => {
        return fileName ? `${BaseUrl}/public/Department_Images/${fileName}` : "https://info.aec.edu.in/AEC/StudentPhotos/22A91A61E5.jpg";
    };

    const Editddept=async()=>{
        const formData = new FormData();
        formData.append('departmentName', formik.values.departmentName);
        formData.append('departmentTitle', formik.values.departmentTitle);
        formData.append('departmentContent', formik.values.departmentContent);
        if (image) formData.append('departmentLogo', image);
        if (image1) formData.append('departmentImage', image1);

        try {
            await axios.put(`${BaseUrl}/api/edit-department/${initialData.id}`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data', // Ensure this is set
                },
            })
            toast.success('Department Updated Successfully!', {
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
                toggle(); // Close the modal
            }, 2500);
            if (onSubmit) onSubmit(); // Trigger any additional action if needed
        } catch (error) {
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
            console.error('Error updating department data:', error);
            console.error('Error updating department data:', error);
        }

    }

    return (
        <Modal isOpen={isOpen} toggle={toggle} centered style={{ maxWidth: '700px', width: '100%' }}>
            <ModalHeader className="bg-light p-3" toggle={toggle}>Edit Coordinator Details</ModalHeader>
            <Form onSubmit={formik.handleSubmit} className="tablelist-form">
                <ModalBody>
                    <div style={{ padding: "0px 10px" }}>
                        <Row>
                            <Col lg="6" className="mb-3" style={{ display: "flex", alignItems: "center", flexDirection: "column" }}>
                                <label>Department Logo:</label>
                                <div className='mb-3' style={{ display: "flex", justifyContent: "center", width: "100%", height: "170px" }}>
                                    <div style={{ height: "170px", width: "170px", position: "relative" }}>
                                        <img
                                            style={{ cursor: 'pointer', height: "170px", width: "165px", borderRadius: "50%" }}
                                            src={image ? URL.createObjectURL(image) : getImageSrc(initialData?.departmentLogo)}
                                            alt="Department Logo"
                                        />
                                    </div>
                                    <input
                                        style={{ opacity: 0, position: "absolute", top: "3%", height: "150px", width: "150px", cursor: "pointer" }}
                                        type="file"
                                        name="departmentLogo"
                                        onChange={handleImageChange}
                                    />
                                </div>
                            </Col>

                            <Col lg="6" style={{ display: "flex", alignItems: "center", flexDirection: "column" }}>
                                <label>Department Image:</label>
                                <div className='mb-3' style={{ display: "flex", justifyContent: "center", width: "100%", height: "170px" }}>
                                    <div style={{ height: "170px", width: "170px", position: "relative" }}>
                                        <img
                                            style={{ cursor: 'pointer', height: "170px", width: "165px", borderRadius: "50%" }}
                                            src={image1 ? URL.createObjectURL(image1) : getImageSrc(initialData?.departmentImage)}
                                            alt="Department Image"
                                        />
                                    </div>
                                    <input
                                        style={{ opacity: 0, position: "absolute", top: "3%", height: "150px", width: "150px", cursor: "pointer" }}
                                        type="file"
                                        name="departmentImage"
                                        onChange={handleImageChange1}
                                    />
                                </div>
                            </Col>
                        </Row>

                        <Row>
                            <Col lg="6" className="mb-3">
                                <label htmlFor="departmentName" className="form-label">Department Name: </label>
                                <input
                                    type="text"
                                    id="departmentName"
                                    name="departmentName"
                                    className={`form-control ${formik.errors.departmentName && formik.touched.departmentName ? 'is-invalid' : ''}`}
                                    placeholder="Enter Department Name"
                                    value={formik.values.departmentName}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    style={{ border: "1px solid black", color: "black", fontWeight: 500 }}
                                />
                                {formik.errors.departmentName && formik.touched.departmentName && (
                                    <div className="invalid-feedback">{formik.errors.departmentName}</div>
                                )}
                            </Col>

                            <Col lg="6" className="mb-3">
                                <label className="form-input">Department Title</label>
                                <input
                                    type="text"
                                    id="departmentTitle"
                                    name="departmentTitle"
                                    className={`form-control ${formik.errors.departmentTitle && formik.touched.departmentTitle ? 'is-invalid' : ''}`}
                                    placeholder="Enter Department Title"
                                    value={formik.values.departmentTitle}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    style={{ border: "1px solid black", color: "black", fontWeight: 500 }}
                                />
                                {formik.errors.departmentTitle && formik.touched.departmentTitle && (
                                    <div className="invalid-feedback">{formik.errors.departmentTitle}</div>
                                )}
                            </Col>
                            <Col lg="12" className="mb-3">
                                <label htmlFor="departmentContent" className="form-label">Content: </label>
                                <textarea
                                    id="departmentContent"
                                    name="departmentContent"
                                    className={`form-control ${formik.errors.departmentContent && formik.touched.departmentContent ? 'is-invalid' : ''}`}
                                    placeholder="Enter Department Content"
                                    value={formik.values.departmentContent}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    style={{ border: "1px solid black", color: "black", fontWeight: 500 }}
                                />
                                {formik.errors.departmentContent && formik.touched.departmentContent && (
                                    <div className="invalid-feedback">{formik.errors.departmentContent}</div>
                                )}
                            </Col>
                        </Row>
                        <ToastContainer />
                    </div>
                </ModalBody>
                <ModalFooter>
                    <Button style={{ backgroundColor: "white", color: "rgb(13, 38, 38)", fontWeight: 600 }} onClick={toggle}>Cancel</Button>
                    <Button color="primary" type="submit" onClick={Editddept}>Save</Button>
                </ModalFooter>
            </Form>
        </Modal>
    );
};

export default FormModal;
