import { IRoute } from '../interfaces/routes.interface';
import { permissions } from './permissions';

/**
 * Enum representing available routes in the application.
 * @enum {string}
 */
export enum availableRoutes {
  //layout
  layout = 'layout',
  //sidebar
  sidebar = 'sidebar',
  // Page Not Found
  pageNotFound = 'page-not-found',
  // Auth
  auth = '',
  filter = 'filter',

  /**
   *  Gyoumu Modules.
   */

  //! M1. Users Management

  usersManagement = 'users-management',
  usersList = 'users-list',
  groupList = 'groups-list',
  inputValidation = 'input-validation',
  add = 'add',
  edit = 'edit',
  authPages = 'auth-pages',

  //! M2. Employee Profile Management

  employeeList = 'employee-list',
  dayReportSummary = 'day-report-summary',
  employeeAddressBook = 'employee-contact-list',
  employeeInsuranceLedger = 'employee-insurance-ledger',
  employeeDetails = 'employee',
  monthReports = 'month-reports',
  weekReports = 'week-reports',

  //! M3. Employee Contract Management

  employeeContractManagement = 'employee-contract-management',
  contractList = 'contract-list',
  unContractedList = 'uncontracted-list',
  fillInContract = 'fill-in-contract',
  fillInContractPage1 = 'page-1',
  fillInContractPage2 = 'page-2',
  viewContract = 'view-contract',
  viewContractPage1 = 'page-1',
  viewContractPage2 = 'page-2',
  editContract = 'edit-contract',
  editContractPage1 = 'page-1',
  editContractPage2 = 'page-2',
  contractTemplate = 'contract-template',
  viewContractTemplate = 'view',
  viewContractTemplatePage1 = 'page-1',
  viewContractTemplatePage2 = 'page-2',
  editContractTemplate = 'edit',
  editContractTemplatePage1 = 'page-1',
  editContractTemplatePage2 = 'page-2',
  previewContractTemplate = 'preview',
  previewContractTemplatePage1 = 'page-1',
  previewContractTemplatePage2 = 'page-2',

  //! M4. Employee Work Management

  employeeTimeManagement = 'employee-work-management',
  listOfDayReport = 'day-reports',
  listOfMonthReport = 'month-reports',
  listOfAnnualReport = 'annual-reports',
  listOfWeekReports = 'week-reports',
  notApprovedReports = 'not-approved-reports',
  approvedReports = 'approved-reports',
  overtimeSettings = 'work-settings',
  workInstructions = 'work-instructions',
  fillInDayReport = 'fill-in-day-report',
  employeeProfileManagement = 'employee-profile-management',

  //! M7. Vehicles Management

  vehiclesManagement = 'vehicles-management',
  vehiclesList = 'vehicles-list',
  vehiclesDetails = 'vehicle-details',
  driversLicensesList = 'drivers-licenses-list',

  //! M8. Salary Management

  salaryManagement = 'salary-management',
  salaryList = 'salary-list',
  salaryDetails = 'salary-details',

  //! M10. Certificates Management

  certificatesManagement = 'certificates-management',
  certificatesList = 'certificates-list',
  certificateDetails = 'certificate-details',
  toBeExpiredList = 'to-be-expired-list',
  certificatesMatrix = 'certificates-matrix',
  certificateSettings = 'certificate-settings',

  //! M11. Overtime Management

  overtimeManagement = 'overtime-management',
  overtimeList = 'overtime-list',
  overtimeConfirm = 'overtime-confirm',
  editOvertime = 'edit',
  fillInOvertime = 'fill-in',
  viewOvertime = 'view-overtime',

  //! M16. Company Details

  companyDetailsManagement = 'company-details-management',
  companyDetails = 'company-details',
  companyStructure = 'company-structure',
  companyDepartment = 'company-department',

  //! M18. Chat

  chat = 'chat',

  //! M20. Calendar

  calendar = 'calendar',

  //! M23. Project Management

  projectManagement = 'projects-management',
  projectsDashboard = 'projects-dashboard',
  projectsList = 'projects-list',
  closedProjectsList = 'closed-projects-list',
  customerProjectsList = 'customer-projects-list',
  closedCustomerProjectsList = 'closed-customer-projects-list',
  teamMembersPerformanceList = 'performance-list',
  projectCharter = 'project-charter',
  addProject = 'add-project',

  //! M25. Knowledge Base Management.

  knowledgeBaseManagement = 'knowledge-base-management',

  //! M31. Accounts Management

  accountsManagement = 'accounts-management',
  accountsList = 'accounts-list',
  categoriesList = 'categories-list',
  accountDetails = 'account-details',
  subTransactions = 'sub-transactions-list',
  mainTransaction = 'main-transactions',
  accountsSetting = 'accounts-setting',

  //! M32. Accounting Material

  accountingMaterial = 'accounting-material',
  foldersList = 'folders-list',
  viewFolder = 'view-folder',

  //! M34. Sales Management

  salesManagement = 'sales-management',
  salesList = 'sales-list',
  salesPayments = 'payments',

  //! M37. Customer Management

  customersManagement = 'customers-management',
  customersList = 'customers-list',
  categoriesSettings = 'categories-settings',

  //! M38. Attendance Management

  attendanceManagement = 'attendance-management',
  attendanceList = 'attendance-list',
}

/**
 * Array of route configurations for the application.
 * @type {IRoute[]}
 */
export const routes: IRoute[] = [
  //! M1. Users Management

  {
    name: availableRoutes.usersManagement,
    url: availableRoutes.usersManagement,
    needed_permission: permissions.m1_module,
    icon: '',
    children: [
      {
        name: availableRoutes.usersList + '.title',
        url: '/' + availableRoutes.usersList,
        icon: '',
      },
      {
        name: availableRoutes.groupList + '.title',
        url: '/' + availableRoutes.groupList,
        icon: '',
      },
    ],
  },

  //! M2. Employee Profile Management

  {
    name: availableRoutes.employeeProfileManagement,
    url: availableRoutes.employeeProfileManagement,
    needed_permission: permissions.m2_module,
    icon: '',
    children: [
      {
        name: availableRoutes.employeeList + '.title',
        url: '/' + availableRoutes.employeeList,
        icon: '',
      },
      {
        name: availableRoutes.employeeAddressBook + '.title',
        url: '/' + availableRoutes.employeeAddressBook,
        icon: '',
      },
      {
        name: availableRoutes.employeeInsuranceLedger + '.title',
        url: '/' + availableRoutes.employeeInsuranceLedger,
        icon: '',
      },
    ],
  },

  //! M3. Employee Contract Management

  {
    name: availableRoutes.employeeContractManagement,
    url: availableRoutes.employeeContractManagement,
    needed_permission: permissions.m3_module,
    icon: '',
    children: [
      {
        name: availableRoutes.contractList + '.title',
        url: '/' + availableRoutes.contractList,
        icon: '',
      },
      {
        name: availableRoutes.unContractedList + '.title',
        url: '/' + availableRoutes.unContractedList,
        icon: '',
      },
      {
        name: availableRoutes.contractTemplate + '.title',
        url: '/' + availableRoutes.contractTemplate,
        icon: '',
      },
    ],
  },

  //! M4. Employee Work Management

  {
    name: availableRoutes.employeeTimeManagement,
    url: availableRoutes.employeeTimeManagement,
    needed_permission: permissions.m4_module,
    icon: '',
    children: [
      {
        name: availableRoutes.listOfDayReport + '.title',
        url: '/' + availableRoutes.listOfDayReport,
        icon: '',
        needed_permission: [permissions.m4_view_calender],
      },
      {
        name: availableRoutes.listOfWeekReports + '.title',
        url: '/' + availableRoutes.listOfWeekReports,
        // TODO: Set the permissions after get it from backend.
        // needed_permission: [permissions.m4_view_work_instructions_list],
        icon: '',
      },
      {
        name: availableRoutes.notApprovedReports + '.title',
        url: '/' + availableRoutes.notApprovedReports,
        needed_permission: [permissions.m4_confirm_month_report, permissions.m4_approve_month_report],
        icon: '',
      },
      {
        name: availableRoutes.approvedReports + '.title',
        url: '/' + availableRoutes.approvedReports,
        needed_permission: [permissions.m4_view_approved_list],
        icon: '',
      },
      {
        name: availableRoutes.listOfAnnualReport + '.title',
        url: '/' + availableRoutes.listOfAnnualReport,
        icon: '',
        needed_permission: [permissions.m4_view_month_reports_list],
      },
      {
        name: availableRoutes.workInstructions + '.title',
        url: '/' + availableRoutes.workInstructions,
        needed_permission: [permissions.m4_view_work_instructions_list],
        icon: '',
      },

      {
        name: availableRoutes.overtimeSettings + '.nick-name',
        url: '/' + availableRoutes.overtimeSettings,
        needed_permission: [permissions.m4_view_overtime_setting],
        icon: '',
      },
    ],
  },

  //! M7. Vehicles Management

  // {
  //   name: availableRoutes.vehiclesManagement,
  //   url: availableRoutes.vehiclesManagement,
  //   needed_permission: permissions.m1_module,
  //   icon: '',
  //   children: [
  //     {
  //       name: availableRoutes.vehiclesList + '.title',
  //       url: '/' + availableRoutes.vehiclesList,
  //       icon: '',
  //     },
  //     {
  //       name: availableRoutes.driversLicensesList + '.title',
  //       url: '/' + availableRoutes.driversLicensesList,
  //       icon: '',
  //     },
  //   ],
  // },

  //! M8. Salary Management

  {
    name: availableRoutes.salaryManagement,
    url: availableRoutes.salaryManagement,
    needed_permission: permissions.m8_module,
    icon: '',
    children: [
      {
        name: availableRoutes.salaryList + '.title',
        url: '/',
        icon: '',
      },
    ],
  },

  //! M10. Certificates Management

  // {
  //   name: availableRoutes.certificatesManagement,
  //   url: availableRoutes.certificatesManagement,
  //   needed_permission: permissions.m10_module,
  //   icon: '',
  //   children: [
  //     {
  //       name: availableRoutes.certificatesList + '.title',
  //       url: '/' + availableRoutes.certificatesList,
  //       icon: '',
  //     },
  //     {
  //       name: availableRoutes.toBeExpiredList + '.title',
  //       url: '/' + availableRoutes.toBeExpiredList,
  //       icon: '',
  //     },
  //     {
  //       name: availableRoutes.certificatesMatrix + '.title',
  //       url: '/' + availableRoutes.certificatesMatrix,
  //       icon: '',
  //     },
  //     {
  //       name: availableRoutes.certificateSettings + '.title',
  //       url: '/' + availableRoutes.certificateSettings,
  //       icon: '',
  //     },
  //   ],
  // },

  //! M11. Overtime Management

  {
    name: availableRoutes.overtimeManagement,
    url: availableRoutes.overtimeManagement,
    needed_permission: permissions.m11_module,
    icon: '',
    children: [
      {
        name: availableRoutes.overtimeList + '.title',
        url: '/',
        icon: '',
      },
    ],
  },

  //! M16. Company Details

  {
    name: availableRoutes.companyDetailsManagement,
    url: availableRoutes.companyDetailsManagement,
    needed_permission: permissions.m16_module,
    icon: '',
    children: [
      {
        name: availableRoutes.companyDetails + '.title',
        url: '/' + availableRoutes.companyDetails,
        icon: '',
      },
      {
        name: availableRoutes.companyDepartment + '.title',
        url: '/' + availableRoutes.companyDepartment,
        icon: '',
      },
      {
        name: availableRoutes.companyStructure + '.title',
        url: '/' + availableRoutes.companyStructure,
        icon: '',
      },
    ],
  },

  //! M18. Chat

  // {
  //   name: availableRoutes.dynamicManagement,
  //   url: availableRoutes.dynamicManagement,
  //   icon: '',
  //   children: [
  //     {
  //       name: availableRoutes.dynamicTablesList + '.title',
  //       url: '/',
  //       icon: '',
  //     },
  //   ],
  // },
  // {
  //   name: availableRoutes.chat,
  //   url: availableRoutes.chat,
  //   // needed_permission: permissions.m8_module,
  //   icon: '',
  //   children: [
  //     {
  //       name: 'title',
  //       url: '/',
  //       icon: '',
  //     },
  //   ],
  // },

  //! M20. Calendar

  // {
  //   name: availableRoutes.calendar,
  //   url: availableRoutes.calendar,
  //   needed_permission: permissions.m20_module,
  //   icon: '',
  //   children: [
  //     {
  //       name: availableRoutes.calendar + '.title',
  //       url: '/',
  //       icon: '',
  //     },
  //   ],
  // },

  //! M23. Project Management

  {
    name: availableRoutes.projectManagement,
    url: availableRoutes.projectManagement,
    needed_permission: permissions.m23_module,
    icon: '',
    children: [
      {
        name: availableRoutes.projectsList + '.title',
        url: '/' + availableRoutes.projectsList,
        icon: '',
      },
      // {
      //   name: availableRoutes.projectsList + '.customer-title',
      //   url: '/' + availableRoutes.customerProjectsList,
      //   icon: '',
      // },
      {
        name: availableRoutes.closedProjectsList + '.title',
        url: '/' + availableRoutes.closedProjectsList,
        icon: '',
        needed_permission: [permissions.m23_view_closed_project],
      },
      // {
      //   name: availableRoutes.closedProjectsList + '.customer-title',
      //   url: '/' + availableRoutes.closedCustomerProjectsList,
      //   icon: '',
      // },
      {
        name: availableRoutes.projectsDashboard + '.my-dashboard',
        url: '/' + 'dashboard/entries',
        icon: '',
      },
    ],
  },

  //! M25. Knowledge Base Management.

  // {
  //   name: availableRoutes.knowledgeBaseManagement,
  //   url: availableRoutes.knowledgeBaseManagement,
  //   // needed_permission: permissions.m1_module,
  //   icon: '',
  //   children: [
  //     {
  //       name: availableRoutes.knowledgeBaseManagement + '.title',
  //       url: '/',
  //       icon: '',
  //     },
  //   ],
  // },

  //! M31. Accounts Management

  // {
  //   name: availableRoutes.accountsManagement,
  //   url: availableRoutes.accountsManagement,
  //   needed_permission: permissions.m31_module,
  //   icon: '',
  //   children: [
  //     {
  //       name: availableRoutes.accountsList + '.title',
  //       url: '/' + availableRoutes.accountsList,
  //       icon: '',
  //     },
  //     {
  //       name: availableRoutes.categoriesList + '.title',
  //       url: '/' + availableRoutes.categoriesList,
  //       needed_permission: [permissions.m31_view_list_of_category],
  //       icon: '',
  //     },
  //     {
  //       name: availableRoutes.accountsSetting + '.title',
  //       url: '/' + availableRoutes.accountsSetting,
  //       needed_permission: [permissions.m31_view_account_type],
  //       icon: '',
  //     },
  //   ],
  // },

  //! M32. Accounting Material

  // {
  //   name: availableRoutes.accountingMaterial,
  //   url: availableRoutes.accountingMaterial,
  //   needed_permission: permissions.m32_module,
  //   icon: '',
  //   children: [
  //     {
  //       name: availableRoutes.foldersList + '.title',
  //       url: '/',
  //       icon: '',
  //     },
  //   ],
  // },

  //! M34. Sales Management

  {
    name: availableRoutes.salesManagement,
    url: availableRoutes.salesManagement,
    needed_permission: permissions.m34_module,
    icon: '',
    children: [
      {
        name: availableRoutes.salesList + '.title',
        url: '/' + availableRoutes.salesList,
        icon: '',
      },
      {
        name: availableRoutes.salesPayments + '.title',
        url: '/' + availableRoutes.salesPayments,
        icon: '',
      },
    ],
  },

  //! M37. Customer Management

  {
    name: availableRoutes.customersManagement,
    url: availableRoutes.customersManagement,
    needed_permission: permissions.m37_module,
    icon: '',
    children: [
      {
        name: availableRoutes.customersList + '.title',
        url: '/' + availableRoutes.customersList,
        icon: '',
      },
      {
        name: availableRoutes.categoriesSettings + '.title',
        url: '/' + availableRoutes.categoriesSettings,
        icon: '',
      },
    ],
  },

  //! M38. Attendance Management

  {
    name: availableRoutes.attendanceManagement,
    url: availableRoutes.attendanceManagement,
    needed_permission: permissions.m38_module,
    icon: '',
    children: [
      {
        name: availableRoutes.attendanceList + '.title',
        url: '/' + availableRoutes.attendanceList,
        icon: '',
      },
    ],
  },
];
