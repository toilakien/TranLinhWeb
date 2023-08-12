import React, { useState } from 'react';
import Dropdown from '../../components/Dropdown';
import { useSelector } from 'react-redux';
import { IRootState } from '../../store';
import Select from 'react-select';

const AddRepairVote = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl' ? true : false;

    const [codeArr, setCodeArr] = useState<string[]>([]);

    const toggleCode = (name: string) => {
        if (codeArr.includes(name)) {
            setCodeArr((value) => value.filter((d) => d !== name));
        } else {
            setCodeArr([...codeArr, name]);
        }
    };
    const options = [
        { value: 'card', label: 'Sim' },
        { value: 'memoryStick', label: 'Thẻ nhớ' },
        { value: 'bumper', label: 'Ốp lưng' },
    ];

    return (
        <div>
            <div className="grid grid-rows-2 grid-flow-col gap-4">
                <div className="panel h-full xl:col-span-1 ...">
                    <div className="flex items-center justify-between dark:text-white-light mb-5">
                        <h5 className="font-semibold text-lg">Thông tin khách hàng</h5>
                    </div>

                    <div className="px-4">
                        <div className="flex justify-between lg:flex-row flex-col">
                            <div className="lg:w-1/2 w-full ltr:lg:mr-6 rtl:lg:ml-6 mb-6">
                                <div className="mt-4 flex items-center">
                                    <label htmlFor="customer" className="ltr:mr-2 rtl:ml-2 w-1/3 mb-0">
                                        Khách hàng
                                    </label>
                                    <input id="customer" type="text" name="customer" className="form-input flex-1" placeholder="Họ và tên" />
                                </div>
                                <div className="mt-4 flex items-center">
                                    <label htmlFor="phone" className="ltr:mr-2 rtl:ml-2 w-1/3 mb-0">
                                        Số điện thoại
                                    </label>
                                    <input id="phone" type="number" name="phone" className="form-input flex-1" placeholder="Nhập số điện thoại" />
                                </div>
                                <div className="mt-4 flex items-center">
                                    <label htmlFor="phoneContact" className="ltr:mr-2 rtl:ml-2 w-1/3 mb-0">
                                        Số điện thoại liên hệ
                                    </label>
                                    <input id="phoneContact" type="text" name="phoneContact" className="form-input flex-1" placeholder="Nhập số điện thoại liên hệ" />
                                </div>
                                <div className="mt-4 flex items-center">
                                    <label htmlFor="address" className="ltr:mr-2 rtl:ml-2 w-1/3 mb-0">
                                        Địa chỉ
                                    </label>
                                    <input id="address" type="text" name="address" className="form-input flex-1" placeholder="Địa chỉ" />
                                </div>
                            </div>
                            <div className="lg:w-1/2 w-full">
                                <div className="flex items-center mt-4">
                                    <label htmlFor="codeCustomer" className="ltr:mr-2 rtl:ml-2 w-1/3 mb-0">
                                        Mã Khách Hàng
                                    </label>
                                    <input id="codeCustomer" type="text" name="codeCustomer" className="form-input flex-1" placeholder="Mã khách hàng" />
                                </div>
                                <div className="flex items-center mt-4">
                                    <label htmlFor="groupCustomer" className="ltr:mr-2 rtl:ml-2 w-1/3 mb-0">
                                        Nhóm khách hàng
                                    </label>
                                    <select id="groupCustomer" name="groupCustomer" className="form-select flex-1">
                                        <option value="">Khách lẻ</option>
                                        <option value="United States">Đại lý</option>
                                    </select>
                                </div>
                                <div className="flex items-center mt-4">
                                    <label htmlFor="email" className="ltr:mr-2 rtl:ml-2 w-1/3 mb-0">
                                        Email
                                    </label>
                                    <input id="email" type="email" name="email" className="form-input flex-1" placeholder="Nhập email" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="panel h-full row-span-2 col-span-1 ...">
                    <div className="flex items-center mb-5">
                        <h5 className="font-semibold text-lg dark:text-white-light">Thông tin máy</h5>
                    </div>
                    <div className="px-4">
                        <div className="flex justify-between lg:flex-row flex-col">
                            <div className="lg:w-1/2 w-full ltr:lg:mr-6 rtl:lg:ml-6 mb-6">
                                <div className="mt-4 flex items-center">
                                    <label htmlFor="name" className="ltr:mr-2 rtl:ml-2 w-1/3 mb-0">
                                        Tên máy
                                    </label>
                                    <input id="name" type="text" name="name" className="form-input flex-1" placeholder="Tên máy" />
                                </div>
                                <div className="mt-4 flex items-center">
                                    <label htmlFor="seri" className="ltr:mr-2 rtl:ml-2 w-1/3 mb-0">
                                        IMEI/SERIAL
                                    </label>
                                    <input id="seri" type="number" name="seri" className="form-input flex-1" placeholder="Nhập số IMEI/SERIAL" />
                                </div>
                                <div className="mt-4 flex items-center">
                                    <label htmlFor="descri" className="ltr:mr-2 rtl:ml-2 w-1/3 mb-0">
                                        Mô tả/ tình trạng
                                    </label>
                                    <input id="descri" type="text" name="descri" className="form-input flex-1" placeholder="Mô tả tình trạng" />
                                </div>
                                <div className="mt-4 flex items-center">
                                    <label htmlFor="other" className="ltr:mr-2 rtl:ml-2 w-1/3 mb-0">
                                        Ngoại quan
                                    </label>
                                    <input id="other" type="text" name="other" className="form-input flex-1" placeholder="ngoại quan" />
                                </div>
                            </div>
                            <div className="lg:w-1/2 w-full">
                                <div className="flex items-center mt-4">
                                    <label htmlFor="codeCustomer" className="ltr:mr-2 rtl:ml-2 w-1/3 mb-0">
                                        Mật khẩu
                                    </label>
                                    <input id="codeCustomer" type="text" name="codeCustomer" className="form-input flex-1" placeholder="Mật khẩu" />
                                </div>
                                <div className="flex items-center mt-4">
                                    <label htmlFor="includeAccessory" className="ltr:mr-2 rtl:ml-2 w-1/3 mb-0">
                                        Phụ kiện kèm theo
                                    </label>
                                    <Select className="w-72 ml-5" placeholder="Select an option" options={options} isMulti isSearchable={false} />
                                </div>
                                <div className="flex items-center mt-4">
                                    <label htmlFor="note" className="ltr:mr-2 rtl:ml-2 w-1/3 mb-0">
                                        Ghi chú
                                    </label>
                                    <textarea id="note" name="note" className="form-input flex-1" placeholder="Ghi chú" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="panel h-full p-0 lg:row-span-3 col-span-7 p-2 ...">
                    <div className="flex items-start justify-between dark:text-white-light mt-2 p-3">
                        <h5 className="font-semibold text-lg ">Thông tin phiếu</h5>
                    </div>
                    <div className="px-2">
                        <div className="mt-4 flex items-center">
                            <label htmlFor="name" className="ltr:mr-2 rtl:ml-2 w-1/3 mb-0">
                                Mã phiếu
                            </label>
                            <input id="name" type="text" name="name" className="form-input flex-1" placeholder="Tên máy" />
                        </div>
                        <div className="flex items-center mt-4">
                            <label htmlFor="startDate" className="flex-1 ltr:mr-2 rtl:ml-2 mb-0 ">
                                Ngày nhận
                            </label>
                            <input id="startDate" type="date" name="inv-date" className="form-input  w-[64.5%]" />
                        </div>
                        <div className="flex items-center mt-4">
                            <label htmlFor="startDate" className="flex-1 ltr:mr-2 rtl:ml-2 mb-0">
                                Ngày trả
                            </label>
                            <input id="startDate" type="date" name="inv-date" className="form-input  w-[64.5%]" />
                        </div>
                        <div className="flex items-center mt-4">
                            <label htmlFor="groupCustomer" className="ltr:mr-2 rtl:ml-2 w-1/3 mb-0">
                                NV nhận
                            </label>
                            <select id="recetion" name="recetion" className="form-select flex-1">
                                <option value="">Tuấn</option>
                                <option value="">Kiên</option>
                            </select>
                        </div>
                        <div className="flex items-center mt-4">
                            <label htmlFor="typeRepair" className="ltr:mr-2 rtl:ml-2 w-1/3 mb-0">
                                Loại sửa chữa
                            </label>
                            <select id="typeRepair" name="typeRepair" className="form-select flex-1">
                                <option value="">Sửa chữa</option>
                                <option value="">Hỏng</option>
                            </select>
                        </div>
                        <div className="flex items-center mt-4">
                            <label htmlFor="technicalName" className="ltr:mr-2 rtl:ml-2 w-1/3 mb-0">
                                Kỹ thuật
                            </label>
                            <select id="technicalName" name="technicalName" className="form-select flex-1">
                                <option value="">Tuấn</option>
                                <option value="">Kiên</option>
                            </select>
                        </div>
                        <div className="flex items-center mt-4">
                            <label htmlFor="status" className="ltr:mr-2 rtl:ml-2 w-1/3 mb-0">
                                Trạng thái
                            </label>
                            <select id="status" name="status" className="form-select flex-1">
                                <option value="">Sửa xong</option>
                                <option value=" ">Hỏng</option>
                            </select>
                        </div>
                        <div className="items-center mt-4">
                            <label htmlFor="noteInternal" className="ltr:mr-2 rtl:ml-2 w-1/3 mb-0 ">
                                Ghi chú nội bộ
                            </label>
                            <textarea id="noteInternal" name="noteInternal" className="form-input mt-3 h-48" placeholder="Ghi chú" />
                        </div>
                    </div>
                </div>
            </div>
            <div className="grid grid-rows-3 grid-flow-col gap-4 mt-4">
                <div className="panel h-full xl:col-span-2 ...">
                    <div className="flex items-center justify-between dark:text-white-light mb-5">
                        <h5 className="font-semibold text-lg">Thông tin dịch vụ</h5>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AddRepairVote;
