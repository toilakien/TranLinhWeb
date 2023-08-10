import Tippy from '@tippyjs/react';
import React, { useEffect, useState } from 'react';
import AnimateHeight from 'react-animate-height';
import { IRootState, dispatch } from '../../store';
import { getCustomer } from '../../store/slices/customer';
import { useSelector } from 'react-redux';
import { getCustomerGroup } from '../../store/slices/groupCustomer';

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
            <div className="flex justify-between items-center border-b-2 pb-4">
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
            <div className="panel" id="basic">
                <div className="mb-5">
                    <div className="space-y-2 font-semibold">
                        <div className="border border-[#d3d3d3] rounded dark:border-[#1b2e4b]">
                            <table>
                                <tbody>
                                    {customers.map((customer: any) => {
                                        return (
                                            <>
                                                {' '}
                                                <tr key={customer.customerId}>
                                                    <td>{customer.customerName}</td>

                                                    <td>{customer.note}</td>
                                                    <td>{customer.address}</td>
                                                    <td>
                                                        <button
                                                            type="button"
                                                            className={`p-4 w-full flex items-center text-white-dark dark:bg-[#1b2e4b] ${active === '1' ? '!text-primary' : ''}`}
                                                            onClick={() => setActive(!active)}
                                                        >
                                                            <div className={`ltr:ml-auto rtl:mr-auto ${active === '1' ? 'rotate-180' : ''}`}>
                                                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                    <path d="M19 9L12 15L5 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                                </svg>
                                                            </div>
                                                        </button>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td colSpan={3}>
                                                        <AnimateHeight duration={300} height={active === true ? 'auto' : 0}>
                                                            <table>
                                                                <thead>
                                                                    <tr>
                                                                        <th></th>
                                                                        <th></th>
                                                                        <th>Name</th>
                                                                        <th>Brand</th>
                                                                        <th>Category</th>
                                                                        <th>Unit</th>
                                                                        <th>Purchase Price</th>
                                                                        <th>Sales Price</th>
                                                                        <th>MRP</th>
                                                                        <th>Warehouse</th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody>
                                                                    {tableData.map((data) => {
                                                                        return (
                                                                            <tr key={data.id}>
                                                                                <td className="p-3 border-b border-[#ebedf2] dark:border-[#191e3a] text-center">
                                                                                    <Tippy content="Edit">
                                                                                        <button className="text-[#41ad5f]" type="button">
                                                                                            <svg
                                                                                                width="24"
                                                                                                height="24"
                                                                                                viewBox="0 0 24 24"
                                                                                                fill="none"
                                                                                                xmlns="http://www.w3.org/2000/svg"
                                                                                                className="w-4.5 h-4.5 ltr:mr-2 rtl:ml-2"
                                                                                            >
                                                                                                <path
                                                                                                    d="M15.2869 3.15178L14.3601 4.07866L5.83882 12.5999L5.83881 12.5999C5.26166 13.1771 4.97308 13.4656 4.7249 13.7838C4.43213 14.1592 4.18114 14.5653 3.97634 14.995C3.80273 15.3593 3.67368 15.7465 3.41556 16.5208L2.32181 19.8021L2.05445 20.6042C1.92743 20.9852 2.0266 21.4053 2.31063 21.6894C2.59466 21.9734 3.01478 22.0726 3.39584 21.9456L4.19792 21.6782L7.47918 20.5844L7.47919 20.5844C8.25353 20.3263 8.6407 20.1973 9.00498 20.0237C9.43469 19.8189 9.84082 19.5679 10.2162 19.2751C10.5344 19.0269 10.8229 18.7383 11.4001 18.1612L11.4001 18.1612L19.9213 9.63993L20.8482 8.71306C22.3839 7.17735 22.3839 4.68748 20.8482 3.15178C19.3125 1.61607 16.8226 1.61607 15.2869 3.15178Z"
                                                                                                    stroke="currentColor"
                                                                                                    strokeWidth="1.5"
                                                                                                />
                                                                                                <path
                                                                                                    opacity="0.5"
                                                                                                    d="M14.36 4.07812C14.36 4.07812 14.4759 6.04774 16.2138 7.78564C17.9517 9.52354 19.9213 9.6394 19.9213 9.6394M4.19789 21.6777L2.32178 19.8015"
                                                                                                    stroke="currentColor"
                                                                                                    strokeWidth="1.5"
                                                                                                />
                                                                                            </svg>
                                                                                        </button>
                                                                                    </Tippy>
                                                                                    <Tippy content="Delete">
                                                                                        <button className="text-[#e8696f]" type="button">
                                                                                            <svg
                                                                                                width="24"
                                                                                                height="24"
                                                                                                viewBox="0 0 24 24"
                                                                                                fill="none"
                                                                                                xmlns="http://www.w3.org/2000/svg"
                                                                                                className="w-5 h-5"
                                                                                            >
                                                                                                <path d="M20.5001 6H3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                                                                                <path
                                                                                                    d="M18.8334 8.5L18.3735 15.3991C18.1965 18.054 18.108 19.3815 17.243 20.1907C16.378 21 15.0476 21 12.3868 21H11.6134C8.9526 21 7.6222 21 6.75719 20.1907C5.89218 19.3815 5.80368 18.054 5.62669 15.3991L5.16675 8.5"
                                                                                                    stroke="currentColor"
                                                                                                    strokeWidth="1.5"
                                                                                                    strokeLinecap="round"
                                                                                                />
                                                                                                <path opacity="0.5" d="M9.5 11L10 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                                                                                <path opacity="0.5" d="M14.5 11L14 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                                                                                <path
                                                                                                    opacity="0.5"
                                                                                                    d="M6.5 6C6.55588 6 6.58382 6 6.60915 5.99936C7.43259 5.97849 8.15902 5.45491 8.43922 4.68032C8.44784 4.65649 8.45667 4.62999 8.47434 4.57697L8.57143 4.28571C8.65431 4.03708 8.69575 3.91276 8.75071 3.8072C8.97001 3.38607 9.37574 3.09364 9.84461 3.01877C9.96213 3 10.0932 3 10.3553 3H13.6447C13.9068 3 14.0379 3 14.1554 3.01877C14.6243 3.09364 15.03 3.38607 15.2493 3.8072C15.3043 3.91276 15.3457 4.03708 15.4286 4.28571L15.5257 4.57697C15.5433 4.62992 15.5522 4.65651 15.5608 4.68032C15.841 5.45491 16.5674 5.97849 17.3909 5.99936C17.4162 6 17.4441 6 17.5 6"
                                                                                                    stroke="currentColor"
                                                                                                    strokeWidth="1.5"
                                                                                                />
                                                                                            </svg>
                                                                                        </button>
                                                                                    </Tippy>
                                                                                </td>
                                                                                <td>
                                                                                    <img
                                                                                        className="w-[64px] h-[64px]"
                                                                                        src="data:image/jpeg;base64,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"
                                                                                        alt=""
                                                                                    />
                                                                                </td>
                                                                                <td>
                                                                                    <div className="whitespace-nowrap">{data.name}</div>
                                                                                </td>
                                                                                <td>{data.date}</td>
                                                                                <td>{data.sale}</td>
                                                                                <td>
                                                                                    <div
                                                                                        className={`whitespace-nowrap ${
                                                                                            data.status === 'completed'
                                                                                                ? 'text-success'
                                                                                                : data.status === 'Pending'
                                                                                                ? 'text-secondary'
                                                                                                : data.status === 'In Progress'
                                                                                                ? 'text-info'
                                                                                                : data.status === 'Canceled'
                                                                                                ? 'text-danger'
                                                                                                : 'text-success'
                                                                                        }`}
                                                                                    >
                                                                                        {data.status}
                                                                                    </div>
                                                                                </td>
                                                                            </tr>
                                                                        );
                                                                    })}
                                                                </tbody>
                                                            </table>
                                                        </AnimateHeight>
                                                    </td>
                                                </tr>
                                            </>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default List;
