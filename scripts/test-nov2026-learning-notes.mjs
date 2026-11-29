import assert from 'node:assert/strict';
import fs from 'node:fs';
const idx=JSON.parse(fs.readFileSync('content/index.json','utf8'));
const names=[
  "content/notes/nov2026-infective-endocarditis-enterococcus.md",
  "content/notes/nov2026-gramnegative-bsi-followup.md",
  "content/notes/nov2026-chest-ct-patterns.md",
  "content/notes/nov2026-obstructive-pyelonephritis.md",
  "content/notes/nov2026-vancomycin-obesity-auc.md",
  "content/notes/nov2026-biliary-hepatic-infection.md",
  "content/notes/nov2026-bacterial-meningitis-evd.md",
  "content/notes/nov2026-influenza-vaccine-children.md"
];
assert.equal(names.length,8);
assert.equal(new Set(idx.notes).size,idx.notes.length,'Indexed notes have duplicates');
assert.equal(new Set(names).size,8,'November learning note paths must be unique');
const ids=new Set();
for(const path of names){
 assert.ok(idx.notes.includes(path),'Not indexed: '+path);
 const text=fs.readFileSync(path,'utf8');
 assert.match(text,/^status: draft$/m,'November notes must remain draft');
 assert.match(text,/# 参照文献/,'Missing evidence section: '+path);
 assert.match(text,/2026-11-29/,'Missing audit date: '+path);
 const id=text.match(/^id: (.+)$/m)?.[1];
 assert.ok(id&&!ids.has(id),'Duplicate or missing note id: '+path);
 ids.add(id);
}
assert.ok(idx.notes.includes('content/notes/bacillus-cereus-bacteremia.md'),'Preserve Bacillus notebook');
assert.ok(idx.notes.includes('content/notes/mssa-bacteremia.md'),'Preserve MSSA notebook');
console.log('November 2026 learning notes: 8 unique, indexed, evidence-linked draft notes; old notebooks preserved.');
