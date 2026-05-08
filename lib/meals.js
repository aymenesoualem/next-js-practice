import sql from 'better-sqlite3';
import slugify from 'slugify';
import xss from 'xss';
import fs from 'node:fs';
const db = sql('meals.db');

export async function getMeals() {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  //throw new Error('Failed to fetch meals data.');
  return db.prepare('SELECT * FROM meals').all();
}

export async function getMeal(slug) {
  return db.prepare('SELECT * FROM meals WHERE slug = ?').get(slug);
}
export async function saveMeal(meal) {
  meal.slug = slugify(meal.title, { lower: true });
  meal.instructions = xss(meal.instructions);
  const extension = meal.image.name.split('.').pop();
  const filename = `${meal.slug}.${extension}`;
  const stream = fs.createWriteStream(`public/images/${filename}`);
  const bufferedImage = Buffer.from(await meal.image.arrayBuffer());
  stream.write(bufferedImage, (err) => {
    if (err) {
      console.error('Error saving image:', err);
    }
  });
  meal.image = `/images/${filename}`;
  db.prepare(

    `INSERT INTO meals 
    (title, slug, summary, instructions, image, creator, creator_email) 
    VALUES (@title, @slug, @summary, @instructions, @image, @creator, @creator_email)`
  ).run(
    meal
  );

}
