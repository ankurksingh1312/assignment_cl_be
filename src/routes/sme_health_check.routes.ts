import { Router } from 'express';
import multer from 'multer';
import { z } from 'zod';
import { sequelize } from '../database';
import { SmeHealthCheck, CompanyInfo, ApplicantInfo, Document, File } from '../models';

const router = Router();

// Multer setup for in-memory storage
const storage = multer.memoryStorage();
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10 MB limit per file
    files: 6, // Maximum 6 files
  },
  fileFilter: (req, file, cb: multer.FileFilterCallback) => {
    if (file.mimetype !== 'application/pdf') {
      cb(new Error('Only PDF files are allowed!') as any, false);
    } else {
      cb(null, true);
    }
  },
}).array('files', 6); // 'files' is the field name for your multiple file inputs

// Zod schema for validation
const SgPhoneNumberRegex = /^(\+65)?[689]\d{7}$/; // Basic regex for Singapore phone numbers
const CompanyUenRegex = /^\d{8}[A-Z]$/;

const healthCheckFormSchema = z.object({
  companyName: z.string().min(1, "Company name is required."),
  companyUen: z.string().regex(CompanyUenRegex, "Invalid Company UEN. Must be eight digits followed by an alphabet (e.g., 23141543L)."),
  fullName: z.string().min(1, "Full name is required."),
  positionWithCompany: z.string().min(1, "Position with company is required."),
  email: z.string().email("Invalid email address."),
  mobile: z.string().regex(SgPhoneNumberRegex, "Invalid Singapore phone number. Must start with 6, 8, or 9 (optional +65 prefix)."),
});

router.post('/sme-health-check', upload, async (req, res) => {
  try {
    const validatedData = healthCheckFormSchema.parse(req.body);
    const uploadedFiles = req.files as Express.Multer.File[];

    if (!uploadedFiles || uploadedFiles.length === 0) {
      return res.status(400).json({ message: 'No files uploaded or files are missing.' });
    }

    let smeHealthCheckId: number | undefined;

    await sequelize.transaction(async (t) => {
      // 1. Create SmeHealthCheck entry
      const smeHealthCheck = await SmeHealthCheck.create({
        company_name: validatedData.companyName,
        health_status: 'pending', // Initial status
      }, { transaction: t });
      smeHealthCheckId = smeHealthCheck.id;

      // 2. Save CompanyInfo
      await CompanyInfo.create({
        sme_health_check_id: smeHealthCheckId,
        company_name: validatedData.companyName,
        company_uen: validatedData.companyUen,
      }, { transaction: t });

      // 3. Save ApplicantInfo
      await ApplicantInfo.create({
        sme_health_check_id: smeHealthCheckId,
        full_name: validatedData.fullName,
        position_with_company: validatedData.positionWithCompany,
        email: validatedData.email,
        mobile: validatedData.mobile,
      }, { transaction: t });

      // 4. Create Document entry
      const documentEntry = await Document.create({
        sme_health_check_id: smeHealthCheckId,
      }, { transaction: t });
      const documentId = documentEntry.id;

      // 5. Save files in the File table
      const filePromises = uploadedFiles.map(file => {
        return File.create({
          document_id: documentId,
          filename: file.originalname,
          size: file.size,
          file_data: file.buffer, // Multer's memory storage provides file.buffer
        }, { transaction: t });
      });
      await Promise.all(filePromises);

      // If all operations succeed, the transaction will be committed automatically.
    });

    // If transaction completes without errors
    res.status(200).json({ sme_health_check_id: smeHealthCheckId, status: 'success' });

  } catch (error) {
    // Handle Multer errors explicitly
    if (error instanceof multer.MulterError) {
      return res.status(400).json({ message: error.message });
    }
    // Handle Zod validation errors
    if (error instanceof z.ZodError) {
      return res.status(400).json({ errors: error.flatten().fieldErrors });
    }
    console.error('API Error:', error);
    res.status(500).json({ message: 'An internal server error occurred.' });
  }
});

router.get('/sme-health-checks', async (req, res) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const pageSize = parseInt(req.query.pageSize as string) || 10;
    const offset = (page - 1) * pageSize;

    const { count, rows } = await SmeHealthCheck.findAndCountAll({
      limit: pageSize,
      offset: offset,
      order: [['created_at', 'ASC']],
      include: [
        {
          model: CompanyInfo,
          as: 'companyInfo',
          attributes: ['company_name', 'company_uen'],
        },
        {
          model: ApplicantInfo,
          as: 'applicantInfo',
          attributes: ['full_name', 'position_with_company', 'email', 'mobile'],
        },
      ],
    });

    res.status(200).json({
      totalItems: count,
      currentPage: page,
      pageSize: pageSize,
      totalPages: Math.ceil(count / pageSize),
      data: rows,
    });

  } catch (error) {
    console.error('API Error fetching health checks:', error);
    res.status(500).json({ message: 'An internal server error occurred while fetching health checks.' });
  }
});

export default router;
