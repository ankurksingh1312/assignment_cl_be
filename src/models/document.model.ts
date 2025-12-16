import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../database';
import { SmeHealthCheck } from './sme_health_check.model';

interface DocumentAttributes {
  id?: number;
  sme_health_check_id: number;
  createdAt?: Date;
  updatedAt?: Date;
}

class Document extends Model<DocumentAttributes> implements DocumentAttributes {
  public id!: number;
  public sme_health_check_id!: number;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Document.init(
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
    tableName: 'documents',
    timestamps: true,
    underscored: true,
  }
);

export { Document };
