import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../database';

interface SmeHealthCheckAttributes {
  id?: number;
  health_status: string;
  company_name: string;
  createdAt?: Date;
  updatedAt?: Date;
}

class SmeHealthCheck extends Model<SmeHealthCheckAttributes> implements SmeHealthCheckAttributes {
  public id!: number;
  public health_status!: string;
  public company_name!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

SmeHealthCheck.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    company_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    health_status: {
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
    tableName: 'sme_health_checks',
    timestamps: true,
    underscored: true,
  }
);

export { SmeHealthCheck };
