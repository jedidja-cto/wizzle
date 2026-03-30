import fs from "node:fs";
import { fileURLToPath } from "node:url";
import YAML from "yaml";

export type SyllabusSubject = {
  code: string;
  name: string;
};

export type SyllabusCatalog = {
  curriculum: string;
  levels: string[];
  subjects: SyllabusSubject[];
};

export function getSyllabusCatalog(): SyllabusCatalog {
  const yamlPath = fileURLToPath(new URL("../data/nssco.yaml", import.meta.url));
  const raw = fs.readFileSync(yamlPath, "utf8");
  return YAML.parse(raw) as SyllabusCatalog;
}
