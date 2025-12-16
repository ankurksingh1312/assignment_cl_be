import { SmeHealthCheck } from './sme_health_check.model';
import { CompanyInfo } from './company_info.model';
import { ApplicantInfo } from './applicant_info.model';
import { Document } from './document.model';
import { File } from './file.model';

// Define associations
SmeHealthCheck.hasOne(CompanyInfo, { foreignKey: 'sme_health_check_id', as: 'companyInfo' });
CompanyInfo.belongsTo(SmeHealthCheck, { foreignKey: 'sme_health_check_id', as: 'smeHealthCheck' });

SmeHealthCheck.hasOne(ApplicantInfo, { foreignKey: 'sme_health_check_id', as: 'applicantInfo' });
ApplicantInfo.belongsTo(SmeHealthCheck, { foreignKey: 'sme_health_check_id', as: 'smeHealthCheck' });

SmeHealthCheck.hasMany(Document, { foreignKey: 'sme_health_check_id', as: 'documents' });
Document.belongsTo(SmeHealthCheck, { foreignKey: 'sme_health_check_id', as: 'smeHealthCheck' });

Document.hasMany(File, { foreignKey: 'document_id', as: 'files' });
File.belongsTo(Document, { foreignKey: 'document_id', as: 'document' });

export {
  SmeHealthCheck,
  CompanyInfo,
  ApplicantInfo,
  Document,
  File,
};
