import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useEffect, useState } from 'react';
import sortBy from 'lodash/sortBy';
import { useDispatch, useSelector } from 'react-redux';
import { IRootState } from '../../store';
import { setPageTitle } from '../../store/themeConfigSlice';
import Dropdown from '../../components/Dropdown';
import Tippy from '@tippyjs/react';
import { Link } from 'react-router-dom';

import { RiSettings2Line } from 'react-icons/ri';

import { BiDotsHorizontalRounded, BiPencil } from 'react-icons/bi';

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
            <div className="flex md:items-center md:flex-row flex-col mb-5 gap-4">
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
                            <input type="text" className="form-input w-[150%]" placeholder="Tìm kiếm theo tên khách hàng, tdv, sdt...." value={search} onChange={(e) => setSearch(e.target.value)} />
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-5 ltr:ml-auto rtl:mr-auto ">
                    <div className="md:flex-auto flex-1">
                        <select defaultValue="date" id="country" className="form-select text-white-dark">
                            <option value="date">Ngày nhận</option>
                        </select>
                    </div>
                    <div className="md:flex-auto flex-1">
                        <select defaultValue="technical" id="country" className="form-select text-white-dark">
                            <option value="technical">Kỹ thuật</option>
                        </select>
                    </div>
                    <div className="md:flex-auto flex-1">
                        <select defaultValue="status" id="country" className="form-select text-white-dark">
                            <option value="status">Trạng thái</option>
                        </select>
                    </div>
                    <div className="">
                        <select defaultValue="groupCustomer" id="country" className="form-select text-white-dark">
                            <option value="groupCustomer">Nhóm KH</option>
                        </select>
                    </div>
                    <div className="w-[100%] mr-3">
                        <select defaultValue="otherPart" id="country" className="form-select text-white-dark">
                            <option value="otherPart">Bộ phận khác</option>
                        </select>
                    </div>
                </div>
            </div>
            <div className="datatables">
                <DataTable
                    sx={{
                        'thead tr': {
                            background: '#f2f9ff',
                        },
                    }}
                    highlightOnHover
                    className={`${isRtl ? 'whitespace-nowrap table-hover' : 'whitespace-nowrap table-hover'}`}
                    records={recordsData}
                    columns={[
                        {
                            accessor: '',
                            title: <RiSettings2Line className="text-xl text-[#4361EE] cursor-pointer" />,
                            sortable: false,
                            titleStyle: { color: '#5772f0' },
                        },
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
                                    <button type="button" className="flex hover:text-info">
                                        <BiPencil className="text-xl" />
                                    </button>
                                    <button type="button" className="flex  hover:text-primary">
                                        <BiDotsHorizontalRounded className="text-xl" />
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
