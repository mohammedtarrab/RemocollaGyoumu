import { CertificateCategory } from "./certificate-category.interface";
import { CertificateSubCategory } from "./certificate-subcategory.interface";
import { Certificate } from "./certificate.interface";

export interface CertificateData {
  certificate : Certificate<number>;
  categories : CertificateCategory[];
  subCategories : CertificateSubCategory[];
}
