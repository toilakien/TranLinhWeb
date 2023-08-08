import React from 'react';
import { Link } from 'react-router-dom';

const AddNew = () => {
    return (
        <div>
            <ul className="flex space-x-2 rtl:space-x-reverse">
                <li>
                    <Link to="#" className="text-primary hover:underline">
                        Product
                    </Link>
                </li>
                <li className="before:content-['/'] ltr:before:mr-2 rtl:before:ml-2">
                    <span>Add New</span>
                </li>
            </ul>
            <div className="pt-5">
                <div className="mb-5">
                    <form>
                        <div className="w-full p-2">
                            <div className="flex items-center justify-between mb-5 pb-2 border-b-2">
                                <h5 className="font-semibold text-lg dark:text-white-light">Manage Supplier</h5>
                            </div>
                            <div className="flex flex-wrap ">
                                <div className="p-2 w-1/4">
                                    <label htmlFor="ctnCustomerName">Customer Name </label>
                                    <input id="ctnCustomerName" type="CustomerName" placeholder="kienle" className="form-input" required />
                                </div>
                                <div className="p-2 w-1/4">
                                    <label htmlFor="ctnContactPerson">Contact Person</label>
                                    <input id="ctnContactPerson" type="text" placeholder="0987654321" className="form-input" required />
                                </div>
                                <div className="w-1/2 p-2">
                                    <label htmlFor="ctnEmail">Email address</label>
                                    <input id="ctnEmail" type="email" placeholder="name@example.com" className="form-input" required />
                                </div>
                                <div className="p-2 w-1/2">
                                    <label htmlFor="ctnWebsite">Website</label>
                                    <input id="ctnWebsite" type="text" placeholder="h.com" className="form-input" required />
                                </div>
                                <div className="p-2 w-1/4">
                                    <label htmlFor="ctnMobiePhone">Mobie Phone</label>
                                    <input id="ctnMobiePhone" type="text" placeholder="0987654321" className="form-input" required />
                                </div>
                                <div className="p-2 w-1/4">
                                    <label htmlFor="ctnPhoneNumber">Phone Number</label>
                                    <input id="ctnPhoneNumber" type="text" placeholder="0987654321" className="form-input" required />
                                </div>
                                <div className="p-2 w-1/2">
                                    <label htmlFor="ctnAddress">Address</label>
                                    <input id="ctnAddress" type="text" placeholder="Viet Nam" className="form-input" required />
                                </div>
                                <div className="p-2 w-1/4">
                                    <label htmlFor="ctnCountry">Country</label>
                                    <input id="ctnCountry" type="text" placeholder="Viet Nam" className="form-input" required />
                                </div>
                                <div className="p-2 w-1/4">
                                    <label htmlFor="ctnCity">City</label>
                                    <input id="ctnCity" type="text" placeholder="Ha Noi" className="form-input" required />
                                </div>
                            </div>
                        </div>
                        <div className="flex">
                            <div className="w-1/2 p-2">
                                <div className="flex items-center justify-between mb-5 pb-2 border-b-2">
                                    <h5 className="font-semibold text-lg dark:text-white-light">Billing Address</h5>
                                </div>
                                <div className="flex flex-wrap ">
                                    <div className="p-2 w-full">
                                        <label htmlFor="ctnAddress">Address</label>
                                        <input id="ctnAddress" type="text" placeholder="Viet Nam" className="form-input" required />
                                    </div>
                                    <div className="p-2 w-1/2">
                                        <label htmlFor="ctnCountry">Country</label>
                                        <input id="ctnCountry" type="text" placeholder="Viet Nam" className="form-input" required />
                                    </div>
                                    <div className="p-2 w-1/2">
                                        <label htmlFor="ctnCity">City</label>
                                        <input id="ctnCity" type="text" placeholder="Ha Noi" className="form-input" required />
                                    </div>
                                </div>
                            </div>
                            <div className="w-1/2 p-2">
                                <div className="flex items-center justify-between mb-5 pb-2 border-b-2">
                                    <h5 className="font-semibold text-lg dark:text-white-light">Shipping Address</h5>
                                </div>
                                <div className="flex flex-wrap ">
                                    <div className="p-2 w-full">
                                        <label htmlFor="ctnAddress">Address</label>
                                        <input id="ctnAddress" type="text" placeholder="Viet Nam" className="form-input" required />
                                    </div>
                                    <div className="p-2 w-1/2">
                                        <label htmlFor="ctnCountry">Country</label>
                                        <input id="ctnCountry" type="text" placeholder="Viet Nam" className="form-input" required />
                                    </div>
                                    <div className="p-2 w-1/2">
                                        <label htmlFor="ctnCity">City</label>
                                        <input id="ctnCity" type="text" placeholder="Ha Noi" className="form-input" required />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="flex">
                            <button type="submit" className="btn btn-primary mt-6 btn-sm">
                                Save
                            </button>
                            <button type="submit" className="btn btn-danger mt-6 ml-4 btn-sm">
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AddNew;
