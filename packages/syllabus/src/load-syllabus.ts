import { getSyllabusCatalog } from "./index";

async function main() {
  const catalog = getSyllabusCatalog();
  console.log(
    `Prepared syllabus loader for ${catalog.curriculum} with ${catalog.subjects.length} subjects.`
  );
}

void main();

