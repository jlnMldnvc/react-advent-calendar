import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const storageDirectory = dirname(fileURLToPath(import.meta.url));   // code is in file (URL path) server/storage/calendarStore.js -->     folder server/storage/
const dataDirectory = join(storageDirectory, "..", "data"); // folder server/data/
const dataFile = join(dataDirectory, "calendar.json");  // file server/data/calendar.json

await mkdir(dataDirectory, { recursive: true });    // make folder server/data

export async function readOpenedFields() {
    try {
        const contents = await readFile(dataFile, 'utf8');    //  returns Buffer without utf8 param --> text
        if (!contents.trim()) {
            return [];
        }
        //
        const fields = JSON.parse(contents);    // JSON text --> JS value (array of objects)
        if (!Array.isArray(fields)) {   // file empty or JSON not valid
            throw new Error("Calendar data must be a JSON array.");
        }
        return fields;  // Promise
        //
        //return JSON.parse(content);
        //
    } catch (error) {
        if (error.code === "ENOENT") {  // file dont exist (empty data)
            await saveOpenedFields([]);
            return [];
        }
        throw error;    // other errors
    }
}

export async function saveOpenedFields(openedFields) {
    const contents = JSON.stringify(openedFields, null, 2); // JS value (array of objects) --> JSON text (formated, 2 space indent)
    await writeFile(dataFile, contents, 'utf8');  // replace all existing file content (text, with utf8 param)
}