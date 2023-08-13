import Tippy from '@tippyjs/react';
import React, { useEffect, useState } from 'react';
import AnimateHeight from 'react-animate-height';
import { IRootState, dispatch } from '../../store';
import { getCustomer } from '../../store/slices/customer';
import { useSelector } from 'react-redux';
import { getCustomerGroup } from '../../store/slices/groupCustomer';
import Dropdown from '../../components/Dropdown';
import { useNavigate } from 'react-router-dom';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { AiFillSetting } from 'react-icons/ai';

const List = () => {
    const navigate = useNavigate();

    const { customers } = useSelector((state: IRootState) => state.customer);
    const { customerGroups } = useSelector((state: IRootState) => state.customerGroup);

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
        <div className="bg-white panel">
            <div className="flex justify-between items-center  p-4">
                <button onClick={() => navigate('/customer/add')} type="submit" className="btn btn-primary btn-xl">
                    <svg className="w-[16px] h-[16px] text-white " aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
                        <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 1v16M1 9h16" />
                    </svg>
                    &nbsp; Thêm khách hàng mới
                </button>
            </div>
            <div className="flex w-full justify-between items-center mb-2">
                <div className="w-2/4 p-4">
                    <input id="search" type="text" placeholder="Tìm kiếm theo mã khách hàng ,tên khách hàng ,số điện thoại" className="form-input" />
                </div>
                <div className="w-2/4 p-4 flex justify-end">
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
                    <div className="dropdown">
                        <Dropdown
                            // placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                            btnClassName="btn btn-outline-dark btn-sm dropdown-toggle"
                            button={
                                <>
                                    Trạng thái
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
                    <div className="dropdown">
                        <Dropdown
                            // placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                            btnClassName="btn btn-outline-dark btn-sm dropdown-toggle"
                            button={
                                <>
                                    Ngày tạo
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
                    <div className="dropdown">
                        <Dropdown
                            btnClassName="btn btn-outline-dark btn-sm dropdown-toggle"
                            button={
                                <>
                                    Bộ lọc khác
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
            <div className="datatables">
                <DataTable
                    className={'whitespace-nowrap table-hover'}
                    records={customers}
                    columns={[
                        {
                            accessor: '',
                            title: (
                                <button>
                                    <AiFillSetting className="text-xl" />
                                </button>
                            ),
                            sortable: false,
                            titleStyle: { color: '#5772f0' },
                        },
                        { accessor: 'customerCode', title: 'Mã khách hàng', sortable: true },
                        { accessor: 'customerName', title: 'Tên khách hàng', sortable: true, cellsStyle: { color: '#5772f0' } },
                        { accessor: 'email', title: 'Email', sortable: true },
                        { accessor: 'phoneNumber', title: 'Số điện thoại', sortable: true },
                        { accessor: 'debt', title: 'Nợ hiện tại', sortable: true },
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
                    selectedRecords={selectedRecords}
                    onSelectedRecordsChange={setSelectedRecords}
                    minHeight={200}
                    paginationText={({ from, to, totalRecords }: any) => `Hiện thị  ${from} - ${to} của ${totalRecords} `}
                />
            </div>
        </div>
    );
};

export default List;
