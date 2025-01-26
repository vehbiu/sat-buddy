import { sql } from "drizzle-orm";
import {
  bigint,
  index,
  mysqlTableCreator,
  timestamp,
  varchar,
  text,
  json,
  mysqlEnum,
  longtext,
} from "drizzle-orm/mysql-core";

export const createTable = mysqlTableCreator((name) => `sat-buddy_${name}`);

export const questions = createTable(
  "question",
  {
    id: varchar("id", { length: 50 }).primaryKey(),
    qtype: mysqlEnum("qtype", ["math", "english"]).notNull(),
    type: mysqlEnum("type", ["mcq", "spr"]).notNull(),
    content: longtext("content"),
    prompt: longtext("prompt"),
    stimulus: longtext("stimulus"),
    rationale: longtext("rationale").notNull(),
    difficulty: mysqlEnum("difficulty", ["E", "M", "H"]),
    options: json("options").$type<Array<{
      id: string;
      content: string;
      correct: boolean;
    }>>(),
    answers: json("answers").$type<string[]>(),
    createdAt: timestamp("created_at")
      .default(sql`CURRENT_TIMESTAMP`)
      .notNull(),
    updatedAt: timestamp("updated_at").onUpdateNow(),
  },
  (table) => ({
    typeIndex: index("type_idx").on(table.type),
    difficultyIndex: index("difficulty_idx").on(table.difficulty),
  })
);