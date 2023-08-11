import Tippy from '@tippyjs/react';
import React, { useEffect, useState } from 'react';
import AnimateHeight from 'react-animate-height';
import { IRootState, dispatch } from '../../store';
import { getCustomer } from '../../store/slices/customer';
import { useSelector } from 'react-redux';
import { getCustomerGroup } from '../../store/slices/groupCustomer';
import Dropdown from '../../components/Dropdown';

const List = () => {
    const { customers } = useSelector((state: IRootState) => state.customer);
    const { customerGroups } = useSelector((state: IRootState) => state.customerGroup);

    useEffect(() => {
        dispatch(getCustomer({ callback: (res: any) => {} }));
        dispatch(getCustomerGroup({ callback: (res: any) => {} }));
    }, []);
    const [active, setActive] = useState<any>(false);
    const tableData = [
        {
            id: 1,
            name: 'John Doe',
            email: 'johndoe@yahoo.com',
            date: '10/08/2020',
            sale: 120,
            status: 'Complete',
            register: '5 min ago',
            progress: '40%',
            position: 'Developer',
            office: 'London',
        },
        {
            id: 2,
            name: 'Shaun Park',
            email: 'shaunpark@gmail.com',
            date: '11/08/2020',
            sale: 400,
            status: 'Pending',
            register: '11 min ago',
            progress: '23%',
            position: 'Designer',
            office: 'New York',
        },
        {
            id: 3,
            name: 'Alma Clarke',
            email: 'alma@gmail.com',
            date: '12/02/2020',
            sale: 310,
            status: 'In Progress',
            register: '1 hour ago',
            progress: '80%',
            position: 'Accountant',
            office: 'Amazon',
        },
        {
            id: 4,
            name: 'Vincent Carpenter',
            email: 'vincent@gmail.com',
            date: '13/08/2020',
            sale: 100,
            status: 'Canceled',
            register: '1 day ago',
            progress: '60%',
            position: 'Data Scientist',
            office: 'Canada',
        },
    ];
    return (
        <div>
            <div className="flex justify-between items-center bg-[#f2f9ff] p-4">
                <div className="">
                    <h5 className="font-semibold text-xl dark:text-white-light">Customers</h5>
                </div>
                <button type="submit" className="btn btn-primary btn-sm">
                    <svg className="w-[16px] h-[16px] text-white " aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
                        <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 1v16M1 9h16" />
                    </svg>
                    &nbsp; Add Customer
                </button>
            </div>
            <div className="flex w-full justify-between items-center">
                <div className="w-1/3 p-4">
                    <input id="search" type="text" placeholder="Search ...." className="form-input" />
                </div>
                <div className="w-1/3 p-4">
                    <div className="dropdown">
                        <Dropdown
                            // placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                            btnClassName="btn btn-outline-dark btn-sm dropdown-toggle"
                            button={
                                <>
                                    Nhóm HK
                                    <span>
                                        <svg className="w-4 h-4 ltr:ml-1 rtl:mr-1 rtl:rotate-180 inline-block" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M19 9L12 15L5 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </span>
                                </>
                            }
                        >
                            <ul className="!min-w-[170px]">
                                <li>
                                    <button type="button">Action</button>
                                </li>
                                <li>
                                    <button type="button">Another action</button>
                                </li>
                                <li>
                                    <button type="button">Something else here</button>
                                </li>
                                <li>
                                    <button type="button">Separated link</button>
                                </li>
                            </ul>
                        </Dropdown>
                    </div>
                </div>
            </div>
            <table>
                <thead>
                    <tr>
                        <th></th>
                        <th>Mã khách hàng</th>
                        <th>Tên khách hàng </th>
                        <th>Số điện thoại </th>
                        <th>Nhóm khách hàng </th>
                        <th>Nợ hiện tại</th>
                        <th>Tổng chi tiêu </th>
                        <th>Số lượng đơn hàng</th>
                        <th>Ngày tạo</th>
                        <th>Trạng thái</th>
                    </tr>
                </thead>
                <tbody>
                    {customers.map((customer: any) => {
                        return (
                            <tr key={customer.customerId}>
                                <td>
                                    <input type="checkbox" className="form-checkbox" />
                                </td>
                                <td>{customer.customerCode}</td>
                                <td>{customer.customerName}</td>
                                <td>{customer.phoneNumber}</td>
                                <td>{customer.customerGroupName}</td>
                                <td>{customer.debt}</td>
                                <td></td>
                                <td></td>
                                <td>{customer.createdDate}</td>
                                <td>{customer.statusName}</td>
                                {/* <td>{customer.gender}</td>
                                <td>{customer.email}</td>
                                <td>{customer.address}</td>
                                <td>{customer.note}</td> */}
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
};

export default List;
