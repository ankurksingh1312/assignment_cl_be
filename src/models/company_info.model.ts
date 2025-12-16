import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../database';
import { SmeHealthCheck } from './sme_health_check.model';

interface CompanyInfoAttributes {
  id?: number;
  sme_health_check_id: number;
  company_name: string;
  company_uen: string;
  createdAt?: Date;
  updatedAt?: Date;
}

class CompanyInfo extends Model<CompanyInfoAttributes> implements CompanyInfoAttributes {
  public id!: number;
  public sme_health_check_id!: number;
  public company_name!: string;
  public company_uen!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

CompanyInfo.init(
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    sme_health_check_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: SmeHealthCheck,
        key: 'id',
      },
    },
    company_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    company_uen: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    tableName: 'company_info',
    timestamps: true,
    underscored: true,
  }
);

export { CompanyInfo };
