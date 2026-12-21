// Run from the repository root with node --test tests/reading-lists.test.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const source = fs.readFileSync('reading-lists.js','utf8');
const css = fs.readFileSync('reading-lists.css','utf8');
const editions = JSON.parse(source.match(/const editions = (\{[\s\S]*?\n  \});/)[1]);

test('both pages share one list for each supported language',()=>{
  assert.deepEqual(Object.keys(editions).sort(),['de','en','tr']);
  for (const page of ['index.html','newsstand.html']) {
    const html = fs.readFileSync(page,'utf8');
    assert.match(html,/id="lists"/);
    assert.match(html,/src="reading-lists\.js" defer/);
    assert.match(html,/href="reading-lists\.css"/);
  }
});
for (const [lang,{checked,books,chart}] of Object.entries(editions)) {
  test(lang+' has six distinct books with sources, credits and working cover assets',()=>{
    assert.match(checked,/^\d{4}-\d\d-\d\d$/);
    assert.equal(new Date(checked).toISOString().slice(0,10),checked);
    assert.equal(new URL(chart[1]).protocol,'https:');
    assert.equal(new Set(books.map(b=>b.title)).size,6);
    assert.equal(new Set(books.map(b=>b.href)).size,6);
    assert.deepEqual(books.map(b=>b.kind),['award','award','new','new','classic','ada']);
    for (const book of books) {
      assert.ok(book.author.trim() && book.title.trim());
      assert.equal(new URL(book.href).protocol,'https:');
      if (book.kind==='award') assert.ok(book.award.trim());
      if (book.kind==='ada') assert.ok(book.note.trim());
      if (book.kind==='new') {
        assert.match(book.published,/^\d{4}-(0[1-9]|1[0-2])$/);
        assert.ok(book.published<=checked.slice(0,7));
      }
      assert.ok(!Object.hasOwn(book,'design'),book.title);
      if (book.cover) {
        assert.match(book.cover,/^[a-z0-9-]+$/);
        assert.ok(book.publisher.trim());
        const bytes=fs.readFileSync('images/books/'+book.cover+'.webp');
        assert.equal(bytes.toString('ascii',8,12),'WEBP');
      } else {
        assert.ok(!book.publisher,'Only credit a publisher for an actual cover');
      }
    }
  });
}

test('missing or unavailable covers use a decorative book icon',()=>{
  assert.match(source,/if \(!book\.cover\) return bookIcon\(\)/);
  assert.match(source,/image\.addEventListener\('error',[\s\S]*?wrap\.replaceWith\(bookIcon\(\)\)/);
  assert.match(css,/\.rl-book-icon\{/);
  assert.doesNotMatch(source+css,/rl-design|lists\.design|lists\.placeholder/);
});
