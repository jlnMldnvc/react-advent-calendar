import { Router } from "express";
import { readOpenedFields, saveOpenedFields, } from "../storage/calendarStore.js";

const awards = ["Chocolate", "Cup of hot cocoa", "10% discount", "Some little surprises"];
//
const router = Router();
//
router.get("/opened", async (req, res) => {
    try {
        const fields = await readOpenedFields();
        return res.json({
            success: true,
            fields,
        }); /*[{ fieldNumber:...,  award:"...",  openedAt:"..." },...]*/

    } catch (error) {
        console.error("Could not read calendar data:", error);

        res.status(500).json({
            success: false,
            message: "Could not load calendar data."
        });
    }
});

router.post("/:fieldNumber/open", async (req, res) => {
    const fieldNumber = Number(req.params.fieldNumber);

    if (!Number.isInteger(fieldNumber) || fieldNumber < 1 || fieldNumber > 24) {
        return res.status(400).json({
            success: false,
            message: "Invalid calendar field."
        });
    }

    const today = new Date();    //console.log("Server date:", today.toString());
    const currentDay = today.getDate();
    const currentMonth = today.getMonth() + 1;    // console.log("Current month:", currentMonth);

    if (currentMonth !== 12) {
        return res.status(400).json({
            success: false,
            message: "The advent calendar is available only in December."
        });
    }
    if (fieldNumber > currentDay) { // if (fieldNumber != currentDay)
        return res.status(400).json({
            success: false,
            message: "This field is not available yet."
        });
    }

    try {
        const openedFields = await readOpenedFields();    // read existing array of objects
      
        if (openedFields.some(field =>
            field.fieldNumber === fieldNumber)) {
            return res.status(400).json({
                success: false,
                message: "This field is already open."
            });
        }
        const randomIndex = Math.floor(Math.random() * awards.length);
        const chosenAward = awards[randomIndex];

        openedFields.push({ // add new object in array
            fieldNumber,
            award: chosenAward,
            openedAt: new Date().toISOString()
        }); 

        await saveOpenedFields(openedFields);   // rewrite existing JSON text

        res.json({  // array of objects --> JSON text
            success: true,
            fieldNumber,
            award: chosenAward
        });

    } catch (error) {
        console.error("Could not read or save calendar data:", error);

        return res.status(500).json({
            success: false,
            message: "Could not save the opened field."
        });
    }
});
//
export default router;
//