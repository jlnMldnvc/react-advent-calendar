import express from "express";
import cors from "cors";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

//const openedFields = new Set();

const awards = [
    "Chocolate",
    "Cup of hot cocoa",
    "10% discount",
    "Some little surprises",
];

const filePath = fileURLToPath(import.meta.url);    // ...\server\server.js
const fileName = dirname(filePath); // ...\server
const dataDirectory = join(fileName, "data");   // ...\server\data
const dataFile = join(dataDirectory, "calendar.json");  // ...\server\data\calendar.json

/* const createDir = */ await mkdir(dataDirectory, { recursive: true });    // undefined

async function readOpenedFields() {
    const contents = await readFile(dataFile, { encoding: 'utf8' });    /*[{ fieldNumber:...,  award:"...",  openedAt:"..." },...]*/
    return JSON.parse(contents);
}

async function saveOpenedFields(openedFields) {
    const data = JSON.stringify(openedFields, null, 1);    /*[{ fieldNumber:...,  award:"...",  openedAt:"..." },...]*/
    await writeFile(dataFile, data, { encoding: 'utf8' });
}

app.get("/api/health", (req, res) => { res.json({ status: "ok", message: "Server is running" }); });

app.get("/api/calendar/opened", async (req, res) => {
    try {
        const openedFields = await readOpenedFields();    /*[{ fieldNumber:...,  award:"...",  openedAt:"..." },...]*/
        res.json({ success: true, fields: openedFields });
    } catch (error) {
        console.error("Could not read calendar data:", error);
        res.status(500).json({ success: false, message: "Could not load calendar data." });
    }
});

//app.post("/api/calendar/:fieldNumber/open", (req, res) => {
app.post("/api/calendar/:fieldNumber/open", async (req, res) => {
    //
    const fieldNumber = Number(req.params.fieldNumber);

    const today = new Date();
    //console.log("Server date:", today.toString());
    const currentDay = today.getDate();
    const currentMonth = today.getMonth() + 1;
    // console.log("Current month:", currentMonth);

    if (currentMonth != 12) {
        return res.status(400).json({ success: false, message: "The advent calendar is available only in December." });
    }
    if (!Number.isInteger(fieldNumber) || fieldNumber < 1 || fieldNumber > 24) {
        return res.status(400).json({ success: false, message: "Invalid calendar field." });
    }
    if (fieldNumber > currentDay) { // if (fieldNumber != currentDay)
        return res.status(400).json({ success: false, message: "This field is not available yet." });
    }

    /* if (openedFields.has(fieldNumber)) {
        return res.status(400).json({ success: false, message: "This field is already open." })
    } */

    try {
        const openedFields = await readOpenedFields();    /*[{ fieldNumber:...,  award:"...",  openedAt:"..." },...]*/
        if (openedFields.some(field => field.fieldNumber === fieldNumber)) {
            return res.status(400).json({ success: false, message: "This field is already open." });
        }

        const randomIndex = Math.floor(Math.random() * awards.length);
        const chosenAward = awards[randomIndex];

        //openedFields.add(fieldNumber);

        openedFields.push({ fieldNumber, award: chosenAward, openedAt: new Date().toISOString() });    /*[{ fieldNumber:...,  award:"...",  openedAt:"..." },...]*/
        await saveOpenedFields(openedFields);

        //res.json({ fieldNumber })
        //res.json({ success: true, fieldNumber })
        res.json({ success: true, fieldNumber, award: chosenAward });

    } catch (error) {
        console.error("Could not read or save calendar data:", error);
        return res.status(500).json({ success: false, message: "Could not save the opened field." });
    }
});

const PORT = 3000;
app.listen(PORT, () => { console.log(`Server is running at http://localhost:${PORT}`); });