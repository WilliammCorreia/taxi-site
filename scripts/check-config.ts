import { missingFields } from '../src/config/site.ts';

if (missingFields.length > 0) {
  console.error('À remplir dans src/config/site.ts avant la mise en ligne :');
  for (const field of missingFields) console.error(`  - ${field}`);
  process.exit(1);
}

console.log('Configuration complète, le site peut être mis en ligne.');
