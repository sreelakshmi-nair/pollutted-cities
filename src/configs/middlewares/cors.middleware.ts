import cors from 'cors';

const corsOptions = {
  origin: '*', // Allow all origins, modify for security
  methods: 'GET,POST,PUT,DELETE',
  allowedHeaders: 'Content-Type'
};

export default cors(corsOptions);