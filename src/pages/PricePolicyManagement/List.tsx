import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import sortBy from 'lodash/sortBy';
import { useDispatch, useSelector } from 'react-redux';
import { IRootState, dispatch } from '../../store';
import { setPageTitle } from '../../store/themeConfigSlice';
import { AiOutlineSave } from 'react-icons/ai';
import { IoAddCircleSharp } from 'react-icons/io5';

import { Link } from 'react-router-dom';

import { Transition, Dialog } from '@headlessui/react';

const List = () => {
    const [openCustomerForm, setOpenAddCustomerForm] = useState<any>(false);

    //
    useEffect(() => {
        dispatch(setPageTitle('Danh sách phiếu sửa chữa'));
    });
    const example = [
        {
            pricePolicyId: '1',
            pricePolicyName: 'Đại lý',
            note: 'Không có mô tả',
            chinhsach: 'Toàn hệ thống',
            sl: '1204',
        },
        {
            pricePolicyId: '2',
            pricePolicyName: 'Đại lý',
            note: 'Không có mô tả',
            chinhsach: 'Toàn hệ thống',
            sl: '1204',
        },
        {
            pricePolicyId: '3',
            pricePolicyName: 'Đại lý Cấp 1',
            note: 'Không có mô tả',
            chinhsach: 'Toàn hệ thống',
            sl: '1204',
        },
        {
            pricePolicyId: '1',
            pricePolicyName: 'Đại lý',
            note: 'Không có mô tả',
            chinhsach: 'CN1',
            sl: '1204',
        },
    ];
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl' ? true : false;

    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [initialRecords, setInitialRecords] = useState(example);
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
                    <button onClick={() => setOpenAddCustomerForm(true)} className="btn btn-primary gap-2 w-auto ">
                        <svg className="w-5 h-5" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="12" y1="5" x2="12" y2="19"></line>
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                        </svg>
                        Thêm chính sách giá
                    </button>
                </div>
            </div>
            <div className="datatables panel p-0">
                <DataTable
                    sx={{
                        'thead tr': {
                            background: '#f2f9ff',
                        },
                    }}
                    highlightOnHover
                    className={`${isRtl ? 'whitespace-nowrap table-hover' : 'whitespace-nowrap table-hover'}`}
                    records={example}
                    columns={[
                        { accessor: 'pricePolicyId', title: 'Mã ', sortable: true },
                        { accessor: 'pricePolicyName', title: 'Tên ', sortable: true },
                        { accessor: 'note', title: 'Mô tả', sortable: true },
                        { accessor: 'chinhsach', title: 'Chính sách áp dụng', sortable: true },
                        { accessor: 'sl', title: 'Số lượng sản phẩm', sortable: true },
                    ]}
                    totalRecords={10}
                    recordsPerPage={5}
                    page={1}
                    onPageChange={(p) => setPage(p)}
                    recordsPerPageOptions={PAGE_SIZES}
                    onRecordsPerPageChange={setPageSize}
                    sortStatus={sortStatus}
                    onSortStatusChange={setSortStatus}
                    minHeight={200}
                    paginationText={({ from, to, totalRecords }) => `Showing  ${from} to ${to} of ${totalRecords} entries`}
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
                                    <div className="flex justify-between items-center bg-[#f2f9ff] p-4">
                                        <div className="p-0">
                                            <h5 className="font-semibold text-xl dark:text-white-light">Thêm chính sách giá</h5>
                                        </div>
                                        <div className="flex">
                                            <button onClick={() => setOpenAddCustomerForm(false)} className="ml-8">
                                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                    <form className="p-4 ">
                                        <div className="flex flex-wrap w-full p-2">
                                            <div className="p-2 w-1/2">
                                                <label htmlFor="ctnCustomerName">Tên chính sách </label>
                                                <input id="ctnpricePolicyName" type="pricePolicyName" placeholder="Nhập tên chính sách" className="form-input" required />
                                            </div>
                                            <div className="p-2 w-1/2">
                                                <label htmlFor="maKh">Mã chính sách</label>
                                                <input id="maKh" type="text" placeholder="Nhập mã chính sách" className="form-input" required />
                                            </div>

                                            <div className="w-full p-2">
                                                <label htmlFor="ctnEmail">Mô tả </label>
                                                <textarea id="note" name="note" className="form-input flex-1 h-48" placeholder="Mô tả ..." />
                                            </div>
                                            <div className="w-full p-2 flex justify-center">
                                                <button className=" btn btn-outline-danger gap-2 w-auto mr-4">Hủy</button>
                                                <button className="btn btn-primary gap-2 w-auto ">
                                                    <AiOutlineSave fontSize={'1.2rem'} />
                                                    <span>Lưu</span>
                                                </button>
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
