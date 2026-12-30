import 'dotenv/config';
import { seedSampleContent } from './queries.ts';

seedSampleContent()
  .then((summary) => {
    console.log('Seed completed:', summary);
    process.exit(0);
  })
  .catch((err) => {
    console.error('Seed failed:', err);
    process.exit(1);
  });
