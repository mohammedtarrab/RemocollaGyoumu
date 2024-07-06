import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { QueryStringParameters } from 'src/app/core/api/query-string-parameters';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
import { ApiEndpointsService } from '../../../../core/services/api-endpoints.service';
import { EpmEditResponse } from '../../shared/interfaces/epm-response.interface';
import { AcademicBack } from './academic-background-card/academic-background.interface';
import { EmploymentHistory } from './employment-history-card/employment-history.interface';
import { FamilyDetails } from './family-details-card/family-details.interface';
import { PersonalDetails } from './personal-details-card/personal-details.interface';
import { Qualification } from './qualification-card/qualification.interface';
import { SalaryBank } from './salary-bank-card/salary-bank.interface';
import { SocialInsurance } from './social-insurance-card/social-insurance.interface';
import { Work } from './work-expertise-card/work.interface';
/**
 * Service for managing employee personal details.
 * Handles operations such as editing personal cards, fetching addresses, and editing various sections.
 */
@Injectable({
  providedIn: 'root',
})
export class EmployeePersonalService {
  /** Holds the list of prefectures. */
  prefectures;

  constructor(
    private apiEndpointsService: ApiEndpointsService,
    private apiHttpService: ApiHttpService
  ) {}

  /**
   * Edits the personal card details of an employee.
   * @param {FormData} personal_card - The form data for the personal card.
   * @param {number} emp_id - The employee ID.
   * @param {number} personal_id - The personal ID.
   * @return {Observable<EpmEditResponse<PersonalDetails>>} Observable containing the edited personal details.
   */
  editPersonalCard(
    personal_card: FormData,
    emp_id: number,
    personal_id: number
  ): Observable<EpmEditResponse<PersonalDetails>> {
    const url = this.apiEndpointsService.createUrlWithPathVariables('employee', [
      emp_id,
      'personal-details',
      personal_id,
    ]);
    const options = { 'Content-Type': 'multipart/form-data' };
    return this.apiHttpService.post(url, personal_card, options);
  }

  /**
   * Retrieves address details based on the zip code.
   * @param {number} zip_form - The zip code.
   * @return {Observable<any>} Observable containing the address details.
   */
  getAddress(zip_form: number) {
    const url = this.apiEndpointsService
      .createUrlWithQueryParameters('address/index', (qs: QueryStringParameters) => {
        qs.push(`[zip_code]`, `${zip_form}`);
        qs.push('page', 1);
        qs.push('limit', 700);
      })
      .split('?')
      .join('?filter');
    return this.apiHttpService.get(url, { headers: { skip: 'true' } });
  }

  /**
   * Retrieves a list of prefectures.
   * @return {Observable<any>} Observable containing the list of prefectures.
   */
  getPrefecture() {
    const url = this.apiEndpointsService.createUrlWithQueryParameters(
      'address/prefecture',
      (qs: QueryStringParameters) => {
        qs.push('page', 1);
        qs.push('limit', 200);
      }
    );
    this.apiHttpService.get(url, { headers: { skip: 'true' } }).subscribe(res => {
      this.prefectures = res.data;
    });
  }

  /**
   * Retrieves a list of cities based on the prefecture.
   * @param {string} prefecture - The selected prefecture.
   * @return {Observable<any>} Observable containing the list of cities.
   */
  getCities(prefecture: string) {
    const url = this.apiEndpointsService.createUrlWithQueryParameters('address/city', (qs: QueryStringParameters) => {
      qs.push('page', 1);
      qs.push('limit', 100);
      qs.push('filter[prefecture]', prefecture || '');
    });
    return this.apiHttpService.get(url, { headers: { skip: 'true' } });
  }
  /**
   * Edits social insurance details of an employee.
   * @param {SocialInsurance} social_card - The social insurance details.
   * @param {number} emp_id - The employee ID.
   * @return {Observable<EpmEditResponse<SocialInsurance>>} Observable containing the edited social insurance details.
   */
  editSocial(social_card: SocialInsurance, emp_id: number): Observable<EpmEditResponse<SocialInsurance>> {
    const url = this.apiEndpointsService.createUrlWithPathVariables('employee', [emp_id, 'insurance']);
    return this.apiHttpService.post(url, social_card);
  }

  /**
   * Edits family details of an employee.
   * @param {FamilyDetails[]} family_card - The array of family details.
   * @param {number} emp_id - The employee ID.
   * @return {Observable<EpmEditResponse<FamilyDetails[]>>} Observable containing the edited family details.
   */
  editFamilyDetails(family_card: FamilyDetails[], emp_id: number): Observable<EpmEditResponse<FamilyDetails[]>> {
    const url = this.apiEndpointsService.createUrlWithPathVariables('employee', [emp_id, 'family-details']);
    return this.apiHttpService.post(url, family_card);
  }

  /**
   * Edits employment history details of an employee.
   * @param {EmploymentHistory[]} history_card - The array of employment history details.
   * @param {number} emp_id - The employee ID.
   * @return {Observable<EpmEditResponse<EmploymentHistory[]>>} Observable containing the edited employment history details.
   */
  editHistory(history_card: EmploymentHistory[], emp_id: number): Observable<EpmEditResponse<EmploymentHistory[]>> {
    const url = this.apiEndpointsService.createUrlWithPathVariables('employee', [emp_id, 'employee-history']);
    return this.apiHttpService.post(url, history_card);
  }

  /**
   * Edits salary bank details of an employee.
   * @param {SalaryBank} salary_card - The salary bank details.
   * @param {number} emp_id - The employee ID.
   * @return {Observable<EpmEditResponse<SalaryBank[]>>} Observable containing the edited salary bank details.
   */
  editSalary(salary_card: SalaryBank, emp_id: number): Observable<EpmEditResponse<SalaryBank[]>> {
    const url = this.apiEndpointsService.createUrlWithPathVariables('employee', [emp_id, 'salary-bank-account']);
    return this.apiHttpService.post(url, salary_card);
  }

  /**
   * Edits academic background details of an employee.
   * @param {AcademicBack[]} academic_card - The array of academic background details.
   * @param {number} emp_id - The employee ID.
   * @return {Observable<EpmEditResponse<AcademicBack[]>>} Observable containing the edited academic background details.
   */
  editAcademic(academic_card: AcademicBack[], emp_id: number): Observable<EpmEditResponse<AcademicBack[]>> {
    const url = this.apiEndpointsService.createUrlWithPathVariables('employee', [emp_id, 'academic-background']);
    return this.apiHttpService.post(url, academic_card);
  }

  /**
   * Edits qualification details of an employee.
   * @param {Qualification[]} qualification_card - The array of qualification details.
   * @param {number} emp_id - The employee ID.
   * @return {Observable<EpmEditResponse<Qualification[]>>} Observable containing the edited qualification details.
   */
  editQualification(qualification_card: Qualification[], emp_id: number): Observable<EpmEditResponse<Qualification[]>> {
    const url = this.apiEndpointsService.createUrlWithPathVariables('employee', [emp_id, 'qualification']);
    return this.apiHttpService.post(url, qualification_card);
  }

  /**
   * Edits work expertise details of an employee.
   * @param {Work[]} work_card - The array of work expertise details.
   * @param {number} emp_id - The employee ID.
   * @return {Observable<EpmEditResponse<Work[]>>} Observable containing the edited work expertise details.
   */
  editWork(work_card: Work[], emp_id: number): Observable<EpmEditResponse<Work[]>> {
    const url = this.apiEndpointsService.createUrlWithPathVariables('employee', [emp_id, 'work-expertise']);
    return this.apiHttpService.post(url, work_card);
  }
}
