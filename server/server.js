import express from "express";
import cors from "cors";

/* import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url"; */
//
import calendarRoutes from "./routes/calendarRoutes.js";
//
const app = express();
const FRONT_END_PORT = 5173;
app.use(cors({ origin: `http://localhost:${FRONT_END_PORT}` }));
app.use(express.json());

app.get("/api/health", (req, res) => {
    res.json({
        status: "ok",
        message: "Server is running"
    });
});

//const openedFields = new Set();

//const awards = ["Chocolate", "Cup of hot cocoa", "10% discount", "Some little surprises"];

/* const dataDirectory = join(dirname(fileURLToPath(import.meta.url)), "data");   // ...\server\data
const dataFile = join(dataDirectory, "calendar.json");  // ...\server\data\calendar.json
await mkdir(dataDirectory, {    recursive: true});    // undefined

async function readOpenedFields() {
    //return JSON.parse(await readFile(dataFile, { encoding: 'utf8' }));
    try {
        const content = await readFile(dataFile, { encoding: 'utf8' });
        if (!content.trim()) {            return [];        }
        return JSON.parse(content);
    } catch (error) {
        if (error.code === "ENOENT") {            await saveOpenedFields([]);            return [];        }
        throw error;
    }
}

async function saveOpenedFields(openedFields) {
    await writeFile(dataFile,        JSON.stringify(openedFields, null, 1),        { encoding: 'utf8' })
}  */

/* app.get("/api/calendar/opened", async (req, res) => {
    try {
        res.json({            success: true,            fields: await readOpenedFields()        });  
    } catch (error) {
        console.error("Could not read calendar data:", error);
        res.status(500).json({            success: false,            message: "Could not load calendar data."        });
    }
});

app.post("/api/calendar/:fieldNumber/open", async (req, res) => {
    const fieldNumber = Number(req.params.fieldNumber);
    if (!Number.isInteger(fieldNumber) || fieldNumber < 1 || fieldNumber > 24) {
        return res.status(400).json({            success: false,            message: "Invalid calendar field."        });
    }
    const today = new Date(); 
    const currentDay = today.getDate();
    const currentMonth = today.getMonth() + 1;  
    if (currentMonth !== 12) {
        return res.status(400).json({            success: false,            message: "The advent calendar is available only in December."        });
    }
    if (fieldNumber > currentDay) { // if (fieldNumber != currentDay)
        return res.status(400).json({            success: false,            message: "This field is not available yet."        });
    }
    try {
        const openedFields = await readOpenedFields(); 
        if (openedFields.some(field =>
            field.fieldNumber === fieldNumber)) {
            return res.status(400).json({                success: false,                message: "This field is already open."            });
        }
        const chosenAward = awards[Math.floor(Math.random() * awards.length)];
        openedFields.push({            fieldNumber,            award: chosenAward,            openedAt: new Date().toISOString()        }); 
        await saveOpenedFields(openedFields);
        res.json({            success: true,            fieldNumber,            award: chosenAward        });

    } catch (error) {
        console.error("Could not read or save calendar data:", error);
        return res.status(500).json({            success: false,            message: "Could not save the opened field."        });
    }
}); */
//
app.use("/api/calendar", calendarRoutes);
//
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});