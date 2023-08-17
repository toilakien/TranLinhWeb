import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { useEffect, useState } from 'react';
import sortBy from 'lodash/sortBy';
import { useDispatch, useSelector } from 'react-redux';
import { IRootState, dispatch } from '../../store';
import { setPageTitle } from '../../store/themeConfigSlice';
import Dropdown from '../../components/Dropdown';
import Tippy from '@tippyjs/react';
import { Link } from 'react-router-dom';

import { getCustomerGroup } from '../../store/slices/groupCustomer';

const List = () => {
    useEffect(() => {
        dispatch(getCustomerGroup({ callback: (res: any) => {} }));
    }, []);
    useEffect(() => {
        dispatch(setPageTitle('Danh sách phiếu sửa chữa'));
    });
    const { customerGroups } = useSelector((state: IRootState) => state.customerGroup);

    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl' ? true : false;

    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [initialRecords, setInitialRecords] = useState(customerGroups);
    const [recordsData, setRecordsData] = useState(initialRecords);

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
        const data = sortBy(initialRecords, sortStatus.columnAccessor);
        setInitialRecords(sortStatus.direction === 'desc' ? data.reverse() : data);
        setPage(1);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [sortStatus]);
    return (
        <div className="">
            <div className="flex md:items-center md:flex-row flex-col mb-5 gap-4">
                <div className="flex items-center justify-end gap-2 w-full ">
                    <Link to="/repairVote/add" className="btn btn-primary gap-2 w-auto ">
                        <svg className="w-5 h-5" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="12" y1="5" x2="12" y2="19"></line>
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                        </svg>
                        Thêm nhóm khách hàng
                    </Link>
                </div>
            </div>
            <div className="datatables panel p-0">
                <DataTable
                    highlightOnHover
                    className={`${isRtl ? 'whitespace-nowrap table-hover' : 'whitespace-nowrap table-hover'}`}
                    records={customerGroups}
                    columns={[
                        { accessor: 'customerGroupId', title: 'Mã nhóm', sortable: true },
                        { accessor: 'customerGroupName', title: 'Tên nhóm', sortable: true },
                        { accessor: 'note', title: 'Mô tả', sortable: true },
                        { accessor: 'status', title: 'Chính sách giá', sortable: true },
                        { accessor: 'status', title: 'Số lượng khách hàng', sortable: true },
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

export default List;
