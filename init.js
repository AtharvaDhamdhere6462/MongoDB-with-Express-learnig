const mongoose = require("mongoose");
const Chat = require("./models/chat.js");


main().then(() => {
        console.log("connection is sucessful")
    })
    .catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');


}


let allChats = [{
        from: "neha",
        to: "priya",
        msg: "what are you doing",
        created_at: Date()
    },
    {
        from: "rohan",
        to: "arya",
        msg: "hey where are you",
        created_at: Date()
    },
    {
        from: "styam",
        to: "viraj",
        msg: "gather down the temple",
        created_at: Date()
    },
    {
        from: "neha",
        to: "priya",
        msg: "harry up guys",
        created_at: Date()
    },
];

Chat.insertMany(allChats);