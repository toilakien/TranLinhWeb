import React from 'react';

const AddNew = () => {
    return (
        <div className="bg-white panel p-0">
            <div className="flex justify-between items-center bg-[#f2f9ff] p-4">
                <div className="">
                    <h5 className="font-semibold text-xl dark:text-white-light">Thêm mới khách hàng</h5>
                </div>
                <div className="flex">
                    <button type="submit" className="btn btn-primary btn-xl">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                            <path d="M19.906 9c.382 0 .749.057 1.094.162V9a3 3 0 00-3-3h-3.879a.75.75 0 01-.53-.22L11.47 3.66A2.25 2.25 0 009.879 3H6a3 3 0 00-3 3v3.162A3.756 3.756 0 014.094 9h15.812zM4.094 10.5a2.25 2.25 0 00-2.227 2.568l.857 6A2.25 2.25 0 004.951 21H19.05a2.25 2.25 0 002.227-1.932l.857-6a2.25 2.25 0 00-2.227-2.568H4.094z" />
                        </svg>
                        &nbsp; Lưu
                    </button>
                    <button className="ml-8">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
            </div>
            <form className="p-4">
                <div className="w-full p-2">
                    <div className="flex items-center justify-between mb-5 pb-2 ">
                        <h5 className="font-semibold text-lg dark:text-white-light">Thông tin chung</h5>
                    </div>
                    <div className="flex flex-wrap ">
                        <div className="p-2 w-full">
                            <label htmlFor="ctnCustomerName">Tên khách hàng </label>
                            <input id="ctnCustomerName" type="CustomerName" placeholder="Nhập tên khách hàng" className="form-input" required />
                        </div>
                        <div className="p-2 w-1/2">
                            <label htmlFor="maKh">Mã khách hàng</label>
                            <input id="maKh" type="text" placeholder="Nhập mã khách hàng" className="form-input" required />
                        </div>
                        <div className="p-2 w-1/2">
                            <label htmlFor="maKh">Nhóm khách hàng</label>
                            <select className="form-select form-select-option">
                                <option value="">KH01</option>
                                <option value="">KH02</option>
                            </select>
                        </div>
                        <div className="p-2 w-1/2">
                            <label htmlFor="ctnPhoneNumber">Số điện thoại</label>
                            <input id="ctnPhoneNumber" type="text" placeholder="Nhập số điện thoại" className="form-input" required />
                        </div>
                        <div className="w-1/2 p-2">
                            <label htmlFor="ctnEmail">Email </label>
                            <input id="ctnEmail" type="email" placeholder="Nhập địa chỉ Email" className="form-input" required />
                        </div>

                        <div className="p-2 w-1/2">
                            <label htmlFor="ctnAddress">Địa chỉ cụ thể</label>
                            <input id="ctnAddress" type="text" placeholder="Nhập địa chỉ" className="form-input" required />
                        </div>
                    </div>
                </div>
                <div className="w-full p-2">
                    <div className="flex items-center justify-between mb-5 pb-2 ">
                        <h5 className="font-semibold text-lg dark:text-white-light">Thông tin bổ sung</h5>
                    </div>
                    <div className="flex flex-wrap w-full">
                        <div className="p-2 w-1/2">
                            <label htmlFor="maKh">Giới tính</label>
                            <select className="form-select form-select-option">
                                <option value="">Nam</option>
                                <option value="">Nữ</option>
                            </select>
                        </div>
                        <div className="p-2 w-1/2 relative">
                            <label htmlFor="note" className="ltr:mr-2 rtl:ml-2 w-1/3 mb-0">
                                Ghi chú
                            </label>
                            <textarea id="note" name="note" className="form-input absolute h-28 mt-2 flex-1" placeholder="Nhập ghi chú" />
                        </div>

                        <div className="p-2 w-1/2">
                            <label htmlFor="ctnPhoneNumber">Ngày sinh</label>
                            <input id="ctnPhoneNumber" type="date" placeholder="Chọn ngày sinh" className="form-input" required />
                        </div>
                        <div className="w-1/2 p-2"></div>
                        <div className="w-1/2 p-2">
                            <label htmlFor="ctnEmail">Mã số thuê</label>
                            <input id="ctnEmail" type="email" placeholder="Mã số thuế" className="form-input" required />
                        </div>

                        <div className="p-2 w-1/2">
                            <label htmlFor="ctnAddress">Tag</label>
                            <input id="ctnAddress" type="text" placeholder="" className="form-input" required />
                        </div>
                        <div className="p-2 w-1/2">
                            <label htmlFor="ctnAddress">Công nợ</label>
                            <input id="ctnAddress" type="text" placeholder="Nhập công nợ đầu kỳ" className="form-input" required />
                        </div>
                        <div className="p-2 w-1/2">
                            <label htmlFor="ctnAddress">Facebook</label>
                            <input id="ctnAddress" type="text" placeholder="Nhập link Facebook" className="form-input" required />
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default AddNew;
