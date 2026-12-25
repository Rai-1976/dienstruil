import {PGlite} from '@electric-sql/pglite';import {pgcrypto} from '@electric-sql/pglite/contrib/pgcrypto';import fs from 'fs';
const db=new PGlite({extensions:{pgcrypto}});await db.exec('create role anon;create role authenticated;');await db.exec(fs.readFileSync('../dienstruil/database.sql','utf8'));
console.log((await db.query("select md5(string_agg(proname||prosrc,'' order by proname collate \"C\")) h,count(*) n from pg_proc where pronamespace='public'::regnamespace")).rows)
