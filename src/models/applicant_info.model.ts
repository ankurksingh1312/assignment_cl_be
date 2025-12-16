import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../database';
import { SmeHealthCheck } from './sme_health_check.model';

interface ApplicantInfoAttributes {
  id?: number;
  sme_health_check_id: number;
  full_name: string;
  position_with_company: string;
  email: string;
  mobile: string;
  createdAt?: Date;
  updatedAt?: Date;
}

class ApplicantInfo extends Model<ApplicantInfoAttributes> implements ApplicantInfoAttributes {
  public id!: number;
  public sme_health_check_id!: number;
  public full_name!: string;
  public position_with_company!: string;
  public email!: string;
  public mobile!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

ApplicantInfo.init(
  {
    id: {
      type: DataTypes.INTEGER,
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
    full_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    position_with_company: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    mobile: {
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
    tableName: 'applicant_info',
    timestamps: true,
    underscored: true,
  }
);

export { ApplicantInfo };
