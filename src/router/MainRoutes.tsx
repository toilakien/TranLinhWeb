import { lazy } from 'react';
import AuthGuard from '../utils/route-guard/AuthGuard';
import DefaultLayout from '../components/Layouts/DefaultLayout';
import BlankLayout from '../components/Layouts/BlankLayout';
const Index = lazy(() => import('../pages/Index'));
const Tabs = lazy(() => import('../pages/Components/Tabs'));
const Accordians = lazy(() => import('../pages/Components/Accordians'));
const Modals = lazy(() => import('../pages/Components/Modals'));
const Cards = lazy(() => import('../pages/Components/Cards'));
const Carousel = lazy(() => import('../pages/Components/Carousel'));
const Countdown = lazy(() => import('../pages/Components/Countdown'));
const Counter = lazy(() => import('../pages/Components/Counter'));
const SweetAlert = lazy(() => import('../pages/Components/SweetAlert'));
const Timeline = lazy(() => import('../pages/Components/Timeline'));
const Notification = lazy(() => import('../pages/Components/Notification'));
const MediaObject = lazy(() => import('../pages/Components/MediaObject'));
const ListGroup = lazy(() => import('../pages/Components/ListGroup'));
const PricingTable = lazy(() => import('../pages/Components/PricingTable'));
const LightBox = lazy(() => import('../pages/Components/LightBox'));

const Widgets = lazy(() => import('../pages/Widgets'));
const FontIcons = lazy(() => import('../pages/FontIcons'));
const DragAndDrop = lazy(() => import('../pages/DragAndDrop'));
const Tables = lazy(() => import('../pages/Tables'));
const Basic = lazy(() => import('../pages/DataTables/Basic'));
const Advanced = lazy(() => import('../pages/DataTables/Advanced'));
const Skin = lazy(() => import('../pages/DataTables/Skin'));
const OrderSorting = lazy(() => import('../pages/DataTables/OrderSorting'));
const MultiColumn = lazy(() => import('../pages/DataTables/MultiColumn'));
const MultipleTables = lazy(() => import('../pages/DataTables/MultipleTables'));
const AltPagination = lazy(() => import('../pages/DataTables/AltPagination'));
const Checkbox = lazy(() => import('../pages/DataTables/Checkbox'));
const RangeSearch = lazy(() => import('../pages/DataTables/RangeSearch'));
const Export = lazy(() => import('../pages/DataTables/Export'));
const ColumnChooser = lazy(() => import('../pages/DataTables/ColumnChooser'));
const Profile = lazy(() => import('../pages/Users/Profile'));
const AccountSetting = lazy(() => import('../pages/Users/AccountSetting'));
const KnowledgeBase = lazy(() => import('../pages/Pages/KnowledgeBase'));
const ContactForm = lazy(() => import('../pages/Pages/ContactForm'));
const Faq = lazy(() => import('../pages/Pages/Faq'));
const ComingSoon = lazy(() => import('../pages/Pages/ComingSoon'));
const ERROR404 = lazy(() => import('../pages/Pages/Error404'));
const ERROR500 = lazy(() => import('../pages/Pages/Error500'));
const ERROR503 = lazy(() => import('../pages/Pages/Error503'));
const Maintenence = lazy(() => import('../pages/Pages/Maintenence'));
const LoginBoxed = lazy(() => import('../pages/Authentication/LoginBoxed'));
const RegisterBoxed = lazy(() => import('../pages/Authentication/RegisterBoxed'));
const UnlockBoxed = lazy(() => import('../pages/Authentication/UnlockBox'));
const RecoverIdBoxed = lazy(() => import('../pages/Authentication/RecoverIdBox'));
const LoginCover = lazy(() => import('../pages/Authentication/LoginCover'));
const RegisterCover = lazy(() => import('../pages/Authentication/RegisterCover'));
const RecoverIdCover = lazy(() => import('../pages/Authentication/RecoverIdCover'));
const UnlockCover = lazy(() => import('../pages/Authentication/UnlockCover'));
const About = lazy(() => import('../pages/About'));
const Error = lazy(() => import('../components/Error'));
const Charts = lazy(() => import('../pages/Charts'));
//product
const AddNewProduct = lazy(() => import('../pages/Products/AddNew'));
const ListProduct = lazy(() => import('../pages/Products/List'));
//customer
const ListCustomer = lazy(() => import('../pages/Customers/List'));
const AddCustomer = lazy(() => import('../pages/Customers/AddNew'));

//repairVotes

const RepairVotes = lazy(() => import('../pages/RepairVote/List'));
const AddRepairVotes = lazy(() => import('../pages/RepairVote/Add'));

const MainRoutes = {
    path: '/',
    element: (
        <AuthGuard>
            <DefaultLayout />
        </AuthGuard>
    ),
    children: [
        // dashboard
        {
            path: '/',
            element: <Index />,
        },

        // products
        {
            path: '/product/add',
            element: <AddNewProduct />,
        },
        {
            path: '/product/list',
            element: <ListProduct />,
        },
        //customers
        {
            path: '/customer/list',
            element: <ListCustomer />,
        },
        //repairVote
        {
            path: '/repairVote/list',
            element: <RepairVotes />,
        },
        {
            path: '/repairVote/add',
            element: <AddRepairVotes />,
        },
        // {
        //     path: '/customer/add',
        //     element: <AddCustomer />,
        // },
        // components page
        {
            path: '/components/tabs',
            element: <Tabs />,
        },
        {
            path: '/components/accordions',
            element: <Accordians />,
        },
        {
            path: '/components/modals',
            element: <Modals />,
        },
        {
            path: '/components/cards',
            element: <Cards />,
        },
        {
            path: '/components/carousel',
            element: <Carousel />,
        },
        {
            path: '/components/countdown',
            element: <Countdown />,
        },
        {
            path: '/components/counter',
            element: <Counter />,
        },
        {
            path: '/components/sweetalert',
            element: <SweetAlert />,
        },
        {
            path: '/components/timeline',
            element: <Timeline />,
        },
        {
            path: '/components/notifications',
            element: <Notification />,
        },
        {
            path: '/components/media-object',
            element: <MediaObject />,
        },
        {
            path: '/components/list-group',
            element: <ListGroup />,
        },
        {
            path: '/components/pricing-table',
            element: <PricingTable />,
        },
        {
            path: '/components/lightbox',
            element: <LightBox />,
        },
        // elements page

        // charts page
        {
            path: '/charts',
            element: <Charts />,
        },
        // widgets page
        {
            path: '/widgets',
            element: <Widgets />,
        },
        //  font-icons page
        {
            path: '/font-icons',
            element: <FontIcons />,
        },
        //  Drag And Drop page
        {
            path: '/dragndrop',
            element: <DragAndDrop />,
        },
        //  Tables page
        {
            path: '/tables',
            element: <Tables />,
        },
        // Data Tables
        {
            path: '/datatables/basic',
            element: <Basic />,
        },
        {
            path: '/datatables/advanced',
            element: <Advanced />,
        },
        {
            path: '/datatables/skin',
            element: <Skin />,
        },
        {
            path: '/datatables/order-sorting',
            element: <OrderSorting />,
        },
        {
            path: '/datatables/multi-column',
            element: <MultiColumn />,
        },
        {
            path: '/datatables/multiple-tables',
            element: <MultipleTables />,
        },
        {
            path: '/datatables/alt-pagination',
            element: <AltPagination />,
        },
        {
            path: '/datatables/checkbox',
            element: <Checkbox />,
        },
        {
            path: '/datatables/range-search',
            element: <RangeSearch />,
        },
        {
            path: '/datatables/export',
            element: <Export />,
        },
        {
            path: '/datatables/column-chooser',
            element: <ColumnChooser />,
        },
        // Users page
        {
            path: '/users/profile',
            element: <Profile />,
        },
        {
            path: '/users/user-account-settings',
            element: <AccountSetting />,
        },
        // pages
        {
            path: '/pages/knowledge-base',
            element: <KnowledgeBase />,
        },
        {
            path: '/pages/contact-us',
            element: <ContactForm />,
            layout: 'blank',
        },
        {
            path: '/pages/faq',
            element: <Faq />,
        },
        {
            path: '/pages/coming-soon',
            element: <ComingSoon />,
            layout: 'blank',
        },
        {
            path: '/pages/error404',
            element: <ERROR404 />,
            layout: 'blank',
        },
        {
            path: '/pages/error500',
            element: <ERROR500 />,
            layout: 'blank',
        },
        {
            path: '/pages/error503',
            element: <ERROR503 />,
            layout: 'blank',
        },
        {
            path: '/pages/maintenence',
            element: <Maintenence />,
            layout: 'blank',
        },
    ],
};

export default MainRoutes;
