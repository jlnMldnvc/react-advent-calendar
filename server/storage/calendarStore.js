import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const storageDirectory = dirname(fileURLToPath(import.meta.url));
const dataDirectory = join(storageDirectory, "..", "data");
const dataFile = join(dataDirectory, "calendar.json");

await mkdir(dataDirectory, { recursive: true });

export async function readOpenedFields() {
    try {
        const contents = await readFile(dataFile, { encoding: 'utf8' });
        if (!contents.trim()) {
            return [];
        }
        //
        const fields = JSON.parse(contents);
        if (!Array.isArray(fields)) {
            throw new Error("Calendar data must be a JSON array.");
        }
        return fields;
        //
        //return JSON.parse(content);
        //
    } catch (error) {
        if (error.code === "ENOENT") {
            await saveOpenedFields([]);
            return [];
        }
        throw error;
    }
}

export async function saveOpenedFields(openedFields) {
    await writeFile(dataFile, JSON.stringify(openedFields, null, 2), { encoding: 'utf8' })
}