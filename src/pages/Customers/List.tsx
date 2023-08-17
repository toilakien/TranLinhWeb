import Tippy from '@tippyjs/react';
import React, { Fragment, useEffect, useState } from 'react';
import { IRootState, dispatch } from '../../store';
import { getCustomer } from '../../store/slices/customer';
import { useSelector } from 'react-redux';
import { getCustomerGroup } from '../../store/slices/groupCustomer';
import { useNavigate } from 'react-router-dom';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import moment from 'moment';
import { Dialog, Transition } from '@headlessui/react';
import { RiSettings2Line } from 'react-icons/ri';
const List = () => {
    const navigate = useNavigate();
    const [openCustomerForm, setOpenAddCustomerForm] = useState<any>(false);
    const { customers } = useSelector((state: IRootState) => state.customer);
    const { customerGroups } = useSelector((state: IRootState) => state.customerGroup);
    const convertCustomers =
        customers &&
        customers.map((e: any) => {
            return {
                ...e,
                checkbox: <input type="checkbox" className="form-checkbox" />,
            };
        });
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    // const [initialRecords, setInitialRecords] = useState(sortBy(rowData, 'id'));
    // const [recordsData, setRecordsData] = useState(initialRecords);

    const [selectedRecords, setSelectedRecords] = useState<any>([]);

    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'id',
        direction: 'asc',
    });

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    // useEffect(() => {
    //     const from = (page - 1) * pageSize;
    //     const to = from + pageSize;
    //     setRecordsData([...initialRecords.slice(from, to)]);
    // }, [page, pageSize, initialRecords]);

    // useEffect(() => {
    //     setInitialRecords(() => {
    //         return rowData.filter((item) => {
    //             return (
    //                 item.id.toString().includes(search.toLowerCase()) ||
    //                 item.firstName.toLowerCase().includes(search.toLowerCase()) ||
    //                 item.lastName.toLowerCase().includes(search.toLowerCase()) ||
    //                 item.email.toLowerCase().includes(search.toLowerCase()) ||
    //                 item.phone.toLowerCase().includes(search.toLowerCase())
    //             );
    //         });
    //     });
    //     // eslint-disable-next-line react-hooks/exhaustive-deps
    // }, [search]);

    // useEffect(() => {
    //     const data = sortBy(initialRecords, sortStatus.columnAccessor);
    //     setInitialRecords(sortStatus.direction === 'desc' ? data.reverse() : data);
    //     // eslint-disable-next-line react-hooks/exhaustive-deps
    // }, [sortStatus]);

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
        <div className="bg-white panel p-0">
            <div className="flex justify-between items-center  p-4">
                <button onClick={() => setOpenAddCustomerForm(true)} type="submit" className="btn btn-primary btn-xl">
                    <svg className="w-[16px] h-[16px] text-white " aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
                        <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 1v16M1 9h16" />
                    </svg>
                    &nbsp; Thêm khách hàng mới
                </button>
            </div>
            <div className="flex w-full justify-between items-center mb-2">
                <div className="w-1/3 p-4">
                    <input id="search" type="text" placeholder="Tìm kiếm theo mã khách hàng ,tên khách hàng ,số điện thoại" className="form-input" />
                </div>
                <div className="w-1/3 p-4 flex justify-end">
                    <div className="md:flex-auto ">
                        <select defaultValue="date" id="country" className="form-select text-white-dark">
                            {customerGroups &&
                                customerGroups.map((e: any) => {
                                    return (
                                        <option key={e.customerGroupId} value={e.customerGroupName}>
                                            {e.customerGroupName}
                                        </option>
                                    );
                                })}
                        </select>
                    </div>

                    <div className="md:flex-auto ">
                        <select defaultValue="status" id="country" className="form-select text-white-dark">
                            <option value="status">Trạng thái</option>
                        </select>
                    </div>
                    <div className=" md:flex-auto">
                        <select defaultValue="groupCustomer" id="country" className="form-select text-white-dark">
                            <option value="groupCustomer">Ngày tạo</option>
                        </select>
                    </div>
                    <div className=" md:flex-auto">
                        <select defaultValue="groupCustomer" id="country" className="form-select text-white-dark">
                            <option value="groupCustomer">Bộ lọc khác</option>
                        </select>
                    </div>
                </div>
            </div>
            <div className="datatables ">
                <DataTable
                    sx={{
                        'thead tr': {
                            background: '#f2f9ff',
                        },
                    }}
                    className={'whitespace-nowrap table-hover'}
                    records={convertCustomers}
                    columns={[
                        {
                            accessor: '',
                            title: <RiSettings2Line className="text-xl text-[#4361EE] cursor-pointer" />,
                            sortable: false,
                            titleStyle: { color: '#5772f0' },
                        },
                        {
                            accessor: 'checkbox',
                            title: <input type="checkbox" className="form-checkbox" />,
                            sortable: false,
                            titleStyle: { color: '#5772f0' },
                        },
                        { accessor: 'customerCode', title: 'Mã khách hàng', sortable: true },
                        { accessor: 'customerName', title: 'Tên khách hàng', sortable: true, cellsStyle: { color: '#5772f0' } },
                        { accessor: 'phoneNumber', title: 'Số điện thoại', sortable: true },
                        { accessor: 'customerGroupName', title: 'Nhóm khách hàng', sortable: true },
                        { accessor: 'debt', title: 'Nợ hiện tại', sortable: true },
                        { accessor: 'debt', title: 'Tổng chi tiêu', sortable: true },
                        { accessor: 'debt', title: 'SL đơn hàng', sortable: true },
                        { accessor: 'createdDate', title: 'Ngày tạo', sortable: true, render: ({ date }: any) => <span>{moment(date).format('MM/DD/YYYY')}</span> },
                        { accessor: 'statusName', title: 'Trạng thái', sortable: true },
                    ]}
                    highlightOnHover
                    totalRecords={100}
                    recordsPerPage={10}
                    page={1}
                    onPageChange={(p) => setPage(p)}
                    recordsPerPageOptions={PAGE_SIZES}
                    onRecordsPerPageChange={setPageSize}
                    sortStatus={sortStatus}
                    onSortStatusChange={setSortStatus}
                    minHeight={200}
                    paginationText={({ from, to, totalRecords }: any) => `Hiện thị  ${from} - ${to} của ${totalRecords} `}
                />
            </div>
            <Transition appear show={openCustomerForm} as={Fragment}>
                <Dialog as="div" open={openCustomerForm} onClose={() => setOpenAddCustomerForm(false)} className="relative z-50">
                    <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
                        <div className="fixed inset-0 bg-[black]/60" />
                    </Transition.Child>
                    <div className="fixed inset-0 overflow-y-auto">
                        <div className="flex min-h-full items-center justify-center px-4 py-8">
                            <Transition.Child
                                as={Fragment}
                                enter="ease-out duration-300"
                                enterFrom="opacity-0 scale-95"
                                enterTo="opacity-100 scale-100"
                                leave="ease-in duration-200"
                                leaveFrom="opacity-100 scale-100"
                                leaveTo="opacity-0 scale-95"
                            >
                                <Dialog.Panel className="panel border-0 p-0 rounded-lg overflow-hidden w-full max-w-2xl bg-white text-black dark:text-white-dark">
                                    {' '}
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
                                            <button onClick={() => setOpenAddCustomerForm(false)} className="ml-8">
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
                                                    <textarea id="note" name="note" className="form-input absolute h-32 mt-2  flex-1" placeholder="Nhập ghi chú" />
                                                </div>

                                                <div className="p-2 mt-2 w-1/2">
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
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
        </div>
    );
};

export default List;
