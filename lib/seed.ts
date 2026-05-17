import { v4 as uuidv4 } from 'uuid';
import { Lead, Campaign, Script, CustomField, CustomFieldValue } from '../types';

export function seedDatabase(db: any) {
  // Check if we already have data
  const countStmt = db.prepare('SELECT count(*) as count FROM leads');
  const result = countStmt.get() as { count: number };
  if (result.count > 0) {
    console.log('Database already seeded');
    return;
  }

  // 1. Create Custom Fields
  const fields = [
    { id: uuidv4(), entity_type: 'Lead', name: 'Market Sentiment Index', field_type: 'TEXT' },
    { id: uuidv4(), entity_type: 'Lead', name: 'Digital Risk Factor', field_type: 'NUMBER' },
    { id: uuidv4(), entity_type: 'Lead', name: 'Automation Step', field_type: 'TEXT' },
  ];

  const insertField = db.prepare('INSERT INTO custom_fields (id, entity_type, name, field_type) VALUES (?, ?, ?, ?)');
  fields.forEach(f => insertField.run(f.id, f.entity_type, f.name, f.field_type));

  // 2. Create Leads
  const leadsToInsert = [
    { name: "Law Office of Michael Cougar", rating: 1.0, reviews: 1, hasWebsite: false, score: 98, status: 'Qualified' },
    { name: "Rosalind A Dagradi", rating: 2.0, reviews: 8, hasWebsite: false, score: 95, status: 'New' },
    { name: "Kirchoff Law Offices, LLC", rating: 3.0, reviews: 2, hasWebsite: false, score: 92, status: 'New' },
    { name: "Boyer Robert W", rating: 3.7, reviews: 3, hasWebsite: false, score: 90, status: 'New' },
    { name: "Ferguson Kendell H", rating: 1.8, reviews: 5, hasWebsite: true, score: 88, status: 'Contacted' },
  ];

  const insertLead = db.prepare(`
    INSERT INTO leads (id, first_name, last_name, company, rating, review_count, website, lead_score, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  
  const insertFieldValue = db.prepare(`
    INSERT INTO custom_field_values (id, entity_id, field_id, value)
    VALUES (?, ?, ?, ?)
  `);

  leadsToInsert.forEach((l, index) => {
    const leadId = uuidv4();
    // split name naively
    const parts = l.name.split(' ');
    const firstName = parts[0];
    const lastName = parts.slice(1).join(' ');

    insertLead.run(
      leadId,
      firstName,
      lastName,
      l.name,
      l.rating,
      l.reviews,
      l.hasWebsite ? 'yes' : null,
      l.score,
      l.status
    );

    // Add field values
    insertFieldValue.run(uuidv4(), leadId, fields[0].id, index === 0 ? '1.0 (Critical)' : 'Normal');
    insertFieldValue.run(uuidv4(), leadId, fields[1].id, l.score.toString() + ' / 100');
    insertFieldValue.run(uuidv4(), leadId, fields[2].id, index === 0 ? 'Outreach Block 1' : 'Pending');
  });

  // 3. Create a Campaign
  const campaignId = uuidv4();
  db.prepare('INSERT INTO campaigns (id, name, description, status) VALUES (?, ?, ?, ?)').run(
    campaignId,
    'Grants Pass Reputation Rescue',
    'Outreach to attorneys with low ratings and missing websites.',
    'Active'
  );

  // 4. Create a Script
  db.prepare('INSERT INTO scripts (id, name, content, dynamic_fields) VALUES (?, ?, ?, ?)').run(
    uuidv4(),
    'Reputation Repair Pitch',
    "{{first_name}}, I noticed you only have a single {{rating}}-star rating. In a market as tight as yours, that's effectively a barrier to entry. We've built a system that specifically targets your digital authority. I'd love to show you how we can automate review capture from your successful cases to bury that negative mark within 30 days...",
    JSON.stringify(['first_name', 'rating'])
  );

  console.log('Database seeded successfully');
}
