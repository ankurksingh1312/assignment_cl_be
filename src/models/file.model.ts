import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../database';
import { Document } from './document.model';

interface FileAttributes {
  id?: number;
  document_id: number;
  filename: string;
  size: number;
  file_data: Buffer;
  createdAt?: Date;
  updatedAt?: Date;
}

class File extends Model<FileAttributes> implements FileAttributes {
  public id!: number;
  public document_id!: number;
  public filename!: string;
  public size!: number;
  public file_data!: Buffer;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

File.init(
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    document_id: {
      type: DataTypes.BIGINT,
      allowNull: false,
      references: {
        model: Document,
        key: 'id',
      },
    },
    filename: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    size: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    file_data: {
      type: DataTypes.BLOB,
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
    tableName: 'files',
    timestamps: true,
    underscored: true,
  }
);

export { File };
