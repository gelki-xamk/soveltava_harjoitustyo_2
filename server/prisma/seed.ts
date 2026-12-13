// Toteutettu ChatGPT:n avulla.
// Hyödynnetään alkuperäisen sovelluksen tietovisakysymyksiä.

import { prisma } from "../lib/prisma.js";
import { quizTasks } from "../../src/data/dailyTasks.js";

const main = async () => {

    await prisma.quizQuestion.deleteMany();

    await prisma.quizQuestion.createMany({
        data: quizTasks[0]
    });

    console.log("Tietovisakysymykset lisätty tietokantaan.");

};

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (error) => {
        console.error(error);
        await prisma.$disconnect();
        process.exit(1);
    });