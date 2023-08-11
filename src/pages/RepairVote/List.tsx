import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useEffect, useState } from 'react';
import sortBy from 'lodash/sortBy';
import { useDispatch, useSelector } from 'react-redux';
import { IRootState } from '../../store';
import { setPageTitle } from '../../store/themeConfigSlice';
import Dropdown from '../../components/Dropdown';
import Tippy from '@tippyjs/react';
import { Link } from 'react-router-dom';

const rowData = [
    {
        id: 1,
        dateReceived: '21/10/2000',
        nameCustomer: 'Caroline',
        phone: '+1 (821) 447-3782',
        groupCustomer: 'đại lý',
        service: 'thay mặt kính iphone XS',
        technical: 'POLARAX',
        intoMoney: '10000',
        status: { tooltip: 'Hoàn thành', color: 'primary' },
    },
    {
        id: 2,
        dateReceived: '21/10/1999',
        nameCustomer: 'tuna',
        phone: '0129384844',
        groupCustomer: 'đại lý',
        service: 'thay iphone 13promax',
        technical: 'POLARAX',
        intoMoney: '2000',
        status: { tooltip: 'Sửa xong', color: 'success' },
    },
    {
        id: 3,
        dateReceived: '21/2/1998',
        nameCustomer: 'utis',
        phone: '0807666532',
        groupCustomer: 'đại lý',
        service: 'thay iphone 13promax',
        technical: 'POLARAX',
        intoMoney: '10000',
        status: { tooltip: 'Đang sửa', color: 'warning' },
    },
    {
        id: 4,
        dateReceived: '21/7/2023',
        nameCustomer: 'Lê Văn Kiên',
        phone: '0708666543',
        groupCustomer: 'Khách lẻ',
        service: 'bán iphone 13promax',
        technical: 'Tuna',
        intoMoney: '2000',
        status: { tooltip: 'Trả lại', color: 'danger' },
    },
];

const ListRepairVote = () => {
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(setPageTitle('Danh sách phiếu sửa chữa'));
    });
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl' ? true : false;

    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [initialRecords, setInitialRecords] = useState(sortBy(rowData, 'id'));
    const [recordsData, setRecordsData] = useState(initialRecords);

    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({ columnAccessor: 'id', direction: 'asc' });

    const randomStatusColor = () => {
        const color = ['secondary', 'success', 'danger', 'warning'];
        const random = Math.floor(Math.random() * color.length);
        return color[random];
    };

    const randomStatus = () => {
        const status = ['Hoàn thành', 'Sửa xong', 'Đang sửa', 'Trả lại'];
        const random = Math.floor(Math.random() * status.length);
        return status[random];
    };

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;
        setRecordsData([...initialRecords.slice(from, to)]);
    }, [page, pageSize, initialRecords]);

    useEffect(() => {
        setInitialRecords(() => {
            return rowData.filter((item) => {
                return (
                    item.id.toString().includes(search.toLowerCase()) ||
                    item.dateReceived.toLowerCase().includes(search.toLowerCase()) ||
                    item.nameCustomer.toLowerCase().includes(search.toLowerCase()) ||
                    item.phone.toLowerCase().includes(search.toLowerCase()) ||
                    item.groupCustomer.toLowerCase().includes(search.toLowerCase()) ||
                    item.service.toLowerCase().includes(search.toLowerCase()) ||
                    item.technical.toLowerCase().includes(search.toLowerCase()) ||
                    item.intoMoney.toLowerCase().includes(search.toLowerCase())
                );
            });
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [search]);

    useEffect(() => {
        const data = sortBy(initialRecords, sortStatus.columnAccessor);
        setInitialRecords(sortStatus.direction === 'desc' ? data.reverse() : data);
        setPage(1);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [sortStatus]);
    return (
        <div className="panel">
            <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5">
                <div className="mb-4.5 px-5 flex md:items-center md:flex-row flex-col gap-5">
                    <div className="flex items-center gap-2 ">
                        <Link to="/repairVote/add" className="btn btn-primary gap-2 w-auto">
                            <svg className="w-5 h-5" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="12" y1="5" x2="12" y2="19"></line>
                                <line x1="5" y1="12" x2="19" y2="12"></line>
                            </svg>
                            Tạo phiếu mới
                        </Link>
                        <div className="md:flex-auto flex-1">
                            <div className="ltr:ml-auto rtl:mr-auto">
                                <input
                                    type="text"
                                    className="form-input w-[200%]"
                                    placeholder="Tìm kiếm theo tên khách hàng, số điện thoại...."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                            </div>
                        </div>
                    </div>
                    {/* <div className="flex items-end gap-2 w-[100%]  rtl:mr-auto">
                        <div className="md:flex-auto flex-1 w-[40%] ">
                            <select defaultValue="date" id="country" className="form-select text-white-dark">
                                <option value="date">Ngày nhận</option>
                            </select>
                        </div>
                        <div className="md:flex-auto flex-1 w-[40%]">
                            <select defaultValue="technical" id="country" className="form-select text-white-dark">
                                <option value="technical">Kỹ thuật</option>
                            </select>
                        </div>
                        <div className="md:flex-auto flex-1 w-[40%]">
                            <select defaultValue="status" id="country" className="form-select text-white-dark">
                                <option value="status">Trạng thái</option>
                            </select>
                        </div>
                        <div className="md:flex-auto flex-1 w-[25%]">
                            <select defaultValue="groupCustomer" id="country" className="form-select text-white-dark">
                                <option value="groupCustomer">Nhóm KH</option>
                            </select>
                        </div>
                        <div className="md:flex-auto flex-1 w-[25%]">
                            <select defaultValue="otherPart" id="country" className="form-select text-white-dark">
                                <option value="otherPart">Bộ phận khác</option>
                            </select>
                        </div>
                    </div> */}
                </div>
            </div>
            <div className="datatables">
                <DataTable
                    highlightOnHover
                    className={`${isRtl ? 'whitespace-nowrap table-hover' : 'whitespace-nowrap table-hover'}`}
                    records={recordsData}
                    columns={[
                        { accessor: 'id', title: 'Số phiếu', sortable: true },
                        { accessor: 'dateReceived', title: 'Ngày nhận', sortable: true },
                        { accessor: 'nameCustomer', title: 'Tên khách hàng', sortable: true },
                        { accessor: 'phone', title: 'Số điện thoại', sortable: true },
                        { accessor: 'groupCustomer', title: 'Nhóm KH', sortable: true },
                        { accessor: 'service', title: 'Dịch vụ', sortable: true },
                        { accessor: 'technical', title: 'Kỹ Thuật', sortable: true },
                        { accessor: 'intoMoney', title: 'Thành tiền', sortable: true },
                        {
                            accessor: 'status',
                            sortable: true,
                            render: ({ status }) => <span className={`badge badge-outline-${status.color} `}>{status.tooltip}</span>,
                        },
                        {
                            accessor: 'action',
                            title: 'Actions',
                            sortable: false,
                            textAlignment: 'center',
                            render: ({ id }) => (
                                <div className="flex gap-4 items-center w-max mx-auto">
                                    <div className="flex hover:text-info">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-4.5 h-4.5">
                                            <path
                                                opacity="0.5"
                                                d="M22 10.5V12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2H13.5"
                                                stroke="currentColor"
                                                strokeWidth="1.5"
                                                strokeLinecap="round"
                                            ></path>
                                            <path
                                                d="M17.3009 2.80624L16.652 3.45506L10.6872 9.41993C10.2832 9.82394 10.0812 10.0259 9.90743 10.2487C9.70249 10.5114 9.52679 10.7957 9.38344 11.0965C9.26191 11.3515 9.17157 11.6225 8.99089 12.1646L8.41242 13.9L8.03811 15.0229C7.9492 15.2897 8.01862 15.5837 8.21744 15.7826C8.41626 15.9814 8.71035 16.0508 8.97709 15.9619L10.1 15.5876L11.8354 15.0091C12.3775 14.8284 12.6485 14.7381 12.9035 14.6166C13.2043 14.4732 13.4886 14.2975 13.7513 14.0926C13.9741 13.9188 14.1761 13.7168 14.5801 13.3128L20.5449 7.34795L21.1938 6.69914C22.2687 5.62415 22.2687 3.88124 21.1938 2.80624C20.1188 1.73125 18.3759 1.73125 17.3009 2.80624Z"
                                                stroke="currentColor"
                                                strokeWidth="1.5"
                                            ></path>
                                            <path
                                                opacity="0.5"
                                                d="M16.6522 3.45508C16.6522 3.45508 16.7333 4.83381 17.9499 6.05034C19.1664 7.26687 20.5451 7.34797 20.5451 7.34797M10.1002 15.5876L8.4126 13.9"
                                                stroke="currentColor"
                                                strokeWidth="1.5"
                                            ></path>
                                        </svg>
                                    </div>
                                    <div className="flex hover:text-primary">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                opacity="0.5"
                                                d="M3.27489 15.2957C2.42496 14.1915 2 13.6394 2 12C2 10.3606 2.42496 9.80853 3.27489 8.70433C4.97196 6.49956 7.81811 4 12 4C16.1819 4 19.028 6.49956 20.7251 8.70433C21.575 9.80853 22 10.3606 22 12C22 13.6394 21.575 14.1915 20.7251 15.2957C19.028 17.5004 16.1819 20 12 20C7.81811 20 4.97196 17.5004 3.27489 15.2957Z"
                                                stroke="currentColor"
                                                strokeWidth="1.5"
                                            />
                                            <path
                                                d="M15 12C15 13.6569 13.6569 15 12 15C10.3431 15 9 13.6569 9 12C9 10.3431 10.3431 9 12 9C13.6569 9 15 10.3431 15 12Z"
                                                stroke="currentColor"
                                                strokeWidth="1.5"
                                            />
                                        </svg>
                                    </div>
                                    <button type="button" className="flex hover:text-danger">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5">
                                            <path d="M20.5001 6H3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path>
                                            <path
                                                d="M18.8334 8.5L18.3735 15.3991C18.1965 18.054 18.108 19.3815 17.243 20.1907C16.378 21 15.0476 21 12.3868 21H11.6134C8.9526 21 7.6222 21 6.75719 20.1907C5.89218 19.3815 5.80368 18.054 5.62669 15.3991L5.16675 8.5"
                                                stroke="currentColor"
                                                strokeWidth="1.5"
                                                strokeLinecap="round"
                                            ></path>
                                            <path opacity="0.5" d="M9.5 11L10 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path>
                                            <path opacity="0.5" d="M14.5 11L14 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path>
                                            <path
                                                opacity="0.5"
                                                d="M6.5 6C6.55588 6 6.58382 6 6.60915 5.99936C7.43259 5.97849 8.15902 5.45491 8.43922 4.68032C8.44784 4.65649 8.45667 4.62999 8.47434 4.57697L8.57143 4.28571C8.65431 4.03708 8.69575 3.91276 8.75071 3.8072C8.97001 3.38607 9.37574 3.09364 9.84461 3.01877C9.96213 3 10.0932 3 10.3553 3H13.6447C13.9068 3 14.0379 3 14.1554 3.01877C14.6243 3.09364 15.03 3.38607 15.2493 3.8072C15.3043 3.91276 15.3457 4.03708 15.4286 4.28571L15.5257 4.57697C15.5433 4.62992 15.5522 4.65651 15.5608 4.68032C15.841 5.45491 16.5674 5.97849 17.3909 5.99936C17.4162 6 17.4441 6 17.5 6"
                                                stroke="currentColor"
                                                strokeWidth="1.5"
                                            ></path>
                                        </svg>
                                    </button>
                                </div>
                            ),
                        },
                    ]}
                    totalRecords={initialRecords.length}
                    recordsPerPage={pageSize}
                    page={page}
                    onPageChange={(p) => setPage(p)}
                    recordsPerPageOptions={PAGE_SIZES}
                    onRecordsPerPageChange={setPageSize}
                    sortStatus={sortStatus}
                    onSortStatusChange={setSortStatus}
                    minHeight={200}
                    paginationText={({ from, to, totalRecords }) => `Showing  ${from} to ${to} of ${totalRecords} entries`}
                />
            </div>
        </div>
    );
};

export default ListRepairVote;
