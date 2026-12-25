import fs from 'node:fs/promises';
import path from 'node:path';

import { env } from '@self/consts';
import { Client } from 'pg';

type Direction = 'down' | 'up';

type Migration = {
  direction: Direction;
  id: string;
  name: string;
  path: string;
};

const main = async () => {
  const direction = process.argv[2];

  if(direction !== 'up' && direction !== 'down') {
    console.error('Usage: migrate.ts <up|down>');
    process.exit(1);
  }

  const directory = path.resolve(__dirname, '../src/database/migrations');
  const client = new Client({
    connectionString: env.DATABASE_CONNECTION_STRING,
  });

  await client.connect();

  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS schema_migrations (
        id VARCHAR PRIMARY KEY,
        name VARCHAR NOT NULL,
        applied_at TIMESTAMPTZ NOT NULL DEFAULT now()
      );
    `);

    if(direction === 'up') {
      const files = await fs.readdir(directory);

      const suffix = `.${direction}.sql`;
      const migrations: Array<Migration> = files
        .filter(file => {
          const matches = file.endsWith(suffix);

          return matches;
        })
        .sort()
        .map(file => {
          const migration: Migration = {
            direction,
            id: file.split('.')[0],
            name: file,
            path: path.join(directory, file),
          };

          return migration;
        });

      const applied = await client.query<{ id: string; }>('SELECT id FROM schema_migrations');

      const appliedIds = new Set(applied.rows.map(row => {
        return row.id;
      }));

      for(const migration of migrations) {
        if(appliedIds.has(migration.id)) continue;

        const sql = await fs.readFile(migration.path, 'utf8');

        await client.query(sql);
        await client.query(
          'INSERT INTO schema_migrations (id, name) VALUES ($1, $2)',
          [migration.id, migration.name],
        );

        console.log(`Applied ${migration.name}`);
      }
    } else {
      const latest = await client.query<{ id: string; name: string; }>(`
        SELECT id, name
        FROM schema_migrations
        ORDER BY id DESC
        LIMIT 1
      `);

      const record = latest.rows[0];

      if(!record) {
        console.log('No migrations to roll back.');

        return;
      }

      const name = record.name.replace('.up.sql', '.down.sql');
      const filePath = path.join(directory, name);
      const sql = await fs.readFile(filePath, 'utf8');

      await client.query(sql);
      await client.query('DELETE FROM schema_migrations WHERE id = $1', [record.id]);

      console.log(`Rolled back ${name}`);
    }
  } finally {
    await client.end();
  }
};

(async () => {
  try {
    await main();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
})();
