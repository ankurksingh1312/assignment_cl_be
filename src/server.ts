import express from 'express';
import { sequelize } from './database'; // Import sequelize instance
import smeHealthCheckRoutes from './routes/sme_health_check.routes';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3001;



app.use(cors());


app.use(express.json());

// Routes
app.use('/api', smeHealthCheckRoutes);

app.get('/', (req, res) => {
  res.send('Credilinq Backend is running!');
});

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connection has been established successfully.');
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
};

startServer();
