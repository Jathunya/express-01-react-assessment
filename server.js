import express from "express";
import cors from "cors";

const app = express();

const corsOptions = {
    origin: [
        "http://localhost:5173/",
        "http://localhost:5174/",
        "http://localhost:5175/"
    ],
};

app.use(cors());

app.use(express.json());

app.get("/", (req,res) => {
    res.send("Hello react, i am your server!");
 });

 let members = [];

 //Router (endpoint) to handle POST requests to create a new member
 app.post("/members", (req, res) => {
    const { name, lastname, position } = req.body;

    const newMember = {
    id: String(members.length + 1),
    name: name,
    lastname: lastname,
    position: position
}

members.push(newMember);

res.status(201).json(newMember)
})


app.get("/members", (req, res) => {
    res.status(200).json(members);
})

//Route 4 to handle DELETE requests to delete a member

app.delete("/members/:id", (req, res) => {
    const memberId = req.params.id;

    const memberIndex = members.findIndex((member) => member.id === memberId);

    if(memberIndex !== -1) {
        members.splice(memberIndex, 1);
        
        res.status(200).send(`Member with ID ${memberId} Deleted!`);
    }else{
        res.status(404).send("Member not found.")
    }
})


 const PORT = 3000;

 app.listen(PORT, () => {console.log(`server running on port ${PORT}`);});