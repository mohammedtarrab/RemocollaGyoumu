/** export all the modules permissions as a const */
export const permissions = {
  // M1 Users Management

  m1_list_user: 'm1_list_user',
  m1_store_user: 'm1_store_user',
  m1_show_user: 'm1_show_user',
  m1_update_user: 'm1_update_user',
  m1_destroy_user: 'm1_destroy_user',
  m1_freeze_user: 'm1_freeze_user',
  m1_unfreeze_user: 'm1_unfreeze_user',
  m1_impersonate_user: 'm1_impersonate_user',
  m1_assign_group_user: 'm1_assign_group_user',
  m1_assign_role_user: 'm1_assign_role_user',
  m1_list_group: 'm1_list_group',
  m1_store_group: 'm1_store_group',
  m1_show_group: 'm1_show_group',
  m1_update_group: 'm1_update_group',
  m1_module: 'm1_module',

  // M2 Employee profile Management

  m2_add_academic_employee: 'm2_add_academic_employee',
  m2_add_qualification_employee: 'm2_add_qualification_employee',
  m2_add_work_expertise_employee: 'm2_add_work_expertise_employee',
  m2_add_history_employee: 'm2_add_history_employee',
  m2_add_family_details_employee: 'm2_add_family_details_employee',
  m2_add_salary_bank_account_employee: 'm2_add_salary_bank_account_employee',
  m2_add_social_insurance_employee: 'm2_add_social_insurance_employee',
  m2_edit_personal_details_employee: 'm2_edit_personal_details_employee',
  m2_fill_resigned_employee: 'm2_fill_resigned_employee',
  m2_fill_employed_employee: 'm2_fill_employed_employee',
  m2_email_address_checker_employee: 'm2_email_address_checker_employee',
  m2_add_on_leave_employee: 'm2_add_on_leave_employee',
  m2_edit_on_leave_employee: 'm2_edit_on_leave_employee',
  m2_show_employee: 'm2_show_employee',
  m2_list_employee: 'm2_list_employee',
  m2_list_contact: 'm2_list_contact',
  m2_list_insurances: 'm2_list_insurances',
  m2_export_employee: 'm2_export_employee',
  m2_export_insurances: 'm2_export_insurances',
  m2_export_contact: 'm2_export_contact',
  m2_module: 'm2_module',

  // M3 Employee Contract Management

  m3_module: 'm3_module',

  // M4 Employee Work Management

  m4_module: 'm4_module',
  m4_add_day_type: 'm4_add_day_type',
  m4_edit_day_type: 'm4_edit_day_type',
  m4_delete_day_type: 'm4_delete_day_type',
  m4_fill_work_time_type: 'm4_fill_work_time_type',
  m4_view_calender: 'm4_view_calender',
  m4_fill_entry_type: 'm4_fill_entry_type',
  m4_view_overtime_setting: 'm4_view_overtime_setting',
  m4_view_work_instructions_list: 'm4_view_work_instructions_list',
  m4_view_day_report: 'm4_view_day_report',
  m4_fill_day_report: 'm4_fill_day_report',
  m4_fill_actual_arrival: 'm4_fill_actual_arrival',
  m4_delete_actual_arrival: 'm4_delete_actual_arrival',
  m4_fill_actual_departure: 'm4_fill_actual_departure',
  m4_delete_actual_departure: 'm4_delete_actual_departure',
  m4_view_month_reports_list: 'm4_view_month_reports_list',
  m4_view_month_report: 'm4_view_month_report',
  m4_view_month_report_tasks: 'm4_view_month_report_tasks',
  m4_view_not_approved_list: 'm4_view_not_approved_list',
  m4_view_approved_list: 'm4_view_approved_list',
  m4_approve_month_report: 'm4_approve_month_report',
  m4_add_work_instruction: 'm4_add_work_instruction',
  m4_confirm_month_report: 'm4_confirm_month_report',
  m4_un_confirm_month_report: 'm4_un_confirm_month_report',

  // M8 Salary Management

  m8_module: 'm8_module',
  m8_edit_salary_report: 'm8_edit_salary_report',
  m8_view_salary_report: 'm8_edit_salary_report',
  m8_list_salary_report: 'm8_list_salary_report',

  // M10 Certificate Management

  m10_module: 'm10_module',
  m10_certificate_list: 'm10_certificate_list',
  m10_certificate_export: 'm10_certificate_export',
  m10_certificate_add: 'm10_certificate_add',
  m10_certificate_view: 'm10_certificate_view',
  m10_certificate_edit: 'm10_certificate_edit',
  m10_certificate_delete: 'm10_certificate_delete',
  m10_certificate_renew: 'm10_certificate_renew',
  m10_certificate_assign: 'm10_certificate_assign',
  m10_certificate_unassign: 'm10_certificate_unassign',
  m10_certificate_edit_assigned: 'm10_certificate_edit_assigned',
  m10_certificate_assign_multi: 'm10_certificate_assign_multi',
  m10_certificate_expired_list: 'm10_certificate_expired_list',
  m10_certificates_matrix: 'm10_certificates_matrix',
  m10_certificate_setting: 'm10_certificate_setting',
  m10_certificate_category_add: 'm10_certificate_category_add',
  m10_certificate_category_edit: 'm10_certificate_category_edit',
  m10_certificate_category_delete: 'm10_certificate_category_delete',
  m10_certificate_subCategory_add: 'm10_certificate_subCategory_add',
  m10_certificate_subCategory_edit: 'm10_certificate_subCategory_edit',
  m10_certificate_subCategory_delete: 'm10_certificate_subCategory_delete',

  // M11 Overtime Management

  m11_module: 'm11_module',
  m11_list_report: 'm11_list_report',
  m11_confirm_report: 'm11_confirm_report',
  m11_view_report: 'm11_view_report',
  m11_edit_report: 'm11_edit_report',

  // M16 Company details

  m16_module: 'm16_module',
  m16_edit_company: 'm16_edit_company',
  m16_view_company: 'm16_view_company',
  m16_add_company_office: 'm16_add_company_office',
  m16_add_company_contracting: 'm16_add_company_contracting',
  m16_add_company_department: 'm16_add_company_department',
  m16_view_company_department: 'm16_view_company_department',
  m16_licence_company: 'm16_licence_company',
  m16_edit_department: 'm16_edit_department',
  m16_delete_department: 'm16_delete_department',
  m16_add_job_title: 'm16_add_job_title',
  m16_edit_job_title: 'm16_edit_job_title',
  m16_delete_job_title: 'm16_delete_job_title',

  // M20 Calendar

  m20_module: 'm20_module',
  m20_add_calendar: 'm20_add_calendar',
  m20_view_calendar: 'm20_view_calendar',
  m20_edit_calendar: 'm20_edit_calendar',
  m20_delete_calendar: 'm20_delete_calendar',
  m20_select_calendar: 'm20_select_calendar',
  m20_search_calendar: 'm20_search_calendar',
  m20_add_event: 'm20_add_event',
  m20_view_event: 'm20_view_event',
  m20_edit_event: 'm20_edit_event',
  m20_delete_event: 'm20_delete_event',
  m20_repeat_event: 'm20_repeat_event',

  // M23 Projects Management

  m23_module: 'm23_module',
  m23_add_project: 'm23_add_project',
  m23_edit_project_charter: 'm23_edit_project_charter',
  m23_delete_project: 'm23_delete_project',
  m23_add_category: 'm23_add_category',
  m23_edit_category: 'm23_edit_category',
  m23_delete_category: 'm23_delete_category',
  m23_add_task: 'm23_add_task',
  m23_edit_task: 'm23_edit_task',
  m23_delete_task: 'm23_delete_task',
  m23_view_team_member_entry_details: 'm23_view_team_member_entry_details',
  m23_change_project_status: 'm23_change_project_status',
  m23_change_task_progress: 'm23_change_task_progress',
  m23_view_list_project_performance: 'm23_view_list_project_performance',
  m23_view_team_member_performance: 'm23_view_team_member_performance',
  m23_evaluated_task: 'm23_evaluated_task',
  m23_view_closed_project: 'm23_view_closed_project_list',
  m23_view_all_project_list: 'm23_view_all_project_list',

  // M31 Accounts Management

  m31_module: 'm31_module',
  m31_view_account_type: 'm31_view_account_type',
  m31_add_account_type: 'm31_add_account_type',
  m31_edit_account_type: 'm31_edit_account_type',
  m31_delete_account_type: 'm31_delete_account_type',
  m31_view_list_of_category: 'm31_view_list_of_category',
  m31_add_category: 'm31_add_category',
  m31_edit_category: 'm31_edit_category',
  m31_delete_category: 'm31_delete_category',
  m31_add_account: 'm31_add_account',
  m31_edit_account: 'm31_edit_account',
  m31_view_account_list: 'm31_view_account_list',
  m31_view_account_details: 'm31_view_account_details',
  m31_delete_account: 'm31_delete_account',
  m31_view_list_of_main_transaction: 'm31_view_list_of_main_transaction',
  m31_view_main_transaction: 'm31_view_main_transaction',
  m31_add_main_transaction: 'm31_add_main_transaction',
  m31_edit_main_transaction: 'm31_edit_main_transaction',
  m31_delete_main_transaction: 'm31_delete_main_transaction',
  m31_change_main_transaction_status: 'm31_change_main_transaction_status',
  m31_link_main_transaction: 'm31_link_main_transaction',
  m31_unlink_main_transaction: 'm31_unlink_main_transaction',
  m31_view_list_of_sub_transaction: 'm31_view_list_of_sub_transaction',
  m31_view_sub_transaction: 'm31_view_sub_transaction',
  m31_add_sub_transaction: 'm31_add_sub_transaction',
  m31_edit_sub_transaction: 'm31_edit_sub_transaction',
  m31_delete_sub_transaction: 'm31_delete_sub_transaction',
  m31_change_sub_transaction_status: 'm31_change_sub_transaction_status',
  m31_link_sub_transaction: 'm31_link_sub_transaction',
  m31_unlink_sub_transaction: 'm31_unlink_sub_transaction',

  // M32 Accounting Material

  m32_module: 'm32_module',
  m32_add_folder: 'm32_add_folder',
  m32_edit_folder: 'm32_edit_folder',
  m32_delete_folder: 'm32_delete_folder',
  m32_get_all_folder: 'm32_get_all_folder',
  m32_show_folder: 'm32_show_folder',
  m32_add_file: 'm32_add_file',
  m32_delete_file: 'm32_delete_file',

  // M34 Sales Management

  m34_module: 'm34_module',
  m34_view_list_of_sales: 'm34_view_list_of_sales',
  m34_export_list_of_sales: 'm_34_export_list_of_sales',
  m34_change_status_of_sale: 'm34_change_status_of_sale',
  m34_search_customer: 'm34_search_customer',
  m34_view_details_of_sales: 'm34_view_details_of_sales',
  m34_add_sale: 'm34_add_sale',
  m34_edit_sale: 'm34_edit_sale',
  m34_delete_sale: 'm34_delete_sale',
  m34_view_status_of_sale: 'm34_view_status_of_sale',

  // M37 Customer Management

  m37_module: 'm37_module',
  m37_view_customer: 'm37_view_customer',
  m37_export_customer: 'm37_export_customer',
  m37_create_customer: 'm37_create_customer',
  m37_update_customer: 'm37_update_customer',
  m37_delete_customer: 'm37_delete_customer',

  // M38 Attendance Management

  m38_module: 'm38_module',
  m38_attendance_list: 'm38_attendance_list',
} as const;

type permissionsKeys = keyof typeof permissions;
export type permissionsValues = (typeof permissions)[permissionsKeys];
