const express = require("express");
const cors = require("cors");
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");

//* creating app with express
const app = express();
// use cors as a middleware
app.use(cors());
//* defining port
const port = process.env.PORT || 5000;

app.use(express.json());

require("dotenv").config();
console.log(process.env.DB_USER, process.env.DB_PASS);
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@clustercraft.fp390uo.mongodb.net/?retryWrites=true&w=majority&appName=ClusterCraft`;
// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );

    // creating florafy database
    const florafyDB = client.db("florafyDB");
    const gardenersCollection = florafyDB.collection("gardenersCollection");
    const gardenersTipsCollection = florafyDB.collection(
      "gardenersTipsCollection"
    );

    // save gardeners data into database
    const gardenersDataJson = [
      {
        id: 1,
        name: "Lily Green",
        photo: "https://i.ibb.co/h1BCGFH6/urban-female-gardener-Brooklyn.jpg",
        location: "New York, USA",
        bio: "Passionate about urban gardening and balcony plants.",
        active: "true",
      },
      {
        id: 2,
        name: "Rajesh Kumar",
        photo: "https://i.ibb.co/jkhpq6kQ/man-gardening-in-backyard-Denver.jpg",
        location: "Mumbai, India",
        bio: "Expert in hydroponics and indoor plants.",
        active: "true",
      },
      {
        id: 3,
        name: "Maya Lopez",
        photo: "/images/gardeners/maya.jpg",
        location: "Mexico City, Mexico",
        bio: "Loves composting and organic gardening.",
        active: "false",
      },
      {
        id: 4,
        name: "Oliver Smith",
        photo: "https://i.ibb.co/ymtkdDp7/man-with-greenhouse-Seattle.jpg",
        location: "London, UK",
        bio: "Specializes in vertical gardens and green walls.",
        active: "true",
      },
      {
        id: 5,
        name: "Sofia Petrova",
        photo: "/images/gardeners/sofia.jpg",
        location: "Moscow, Russia",
        bio: "Focus on sustainable gardening techniques.",
        active: "false",
      },
      {
        id: 6,
        name: "Daniel Kim",
        photo: "https://i.ibb.co/1BPggS4/male-gardener-with-plants-Austin.jpg",
        location: "Seoul, South Korea",
        bio: "Enjoys bonsai and miniature gardening.",
        active: "true",
      },
      {
        id: 7,
        name: "Emma Johnson",
        photo: "https://ibb.co/1GVjB3Qn",
        location: "Sydney, Australia",
        bio: "Loves community gardening and workshops.",
        active: "true",
      },
      {
        id: 8,
        name: "Mohamed Ali",
        photo: "/images/gardeners/mohamed.jpg",
        location: "Cairo, Egypt",
        bio: "Expert in desert plants and xeriscaping.",
        active: "false",
      },
      {
        id: 9,
        name: "Chloe Martin",
        photo:
          "https://i.ibb.co/xKDK42Z6/woman-balcony-garden-San-Francisco.jpg",
        location: "Paris, France",
        bio: "Passionate about flower gardening and pollinators.",
        active: "true",
      },
      {
        id: 10,
        name: "Juan Carlos",
        photo: "/images/gardeners/juan.jpg",
        location: "Bogotá, Colombia",
        bio: "Focus on edible gardens and local plants.",
        active: "false",
      },
    ];

    const result = await gardenersCollection.insertMany(gardenersDataJson);

    // get gardeners data from data base

    // const gardenersData = await gardenersCollection.find().toArray();

    // set gardeners data into api /gardeners-details
    app.get("/gardeners-active", async (req, res) => {
      try {
        const sortedData = await gardenersCollection
          .find({ active: "true" })
          .limit(6)
          .toArray();

        res.send(sortedData);
      } catch (error) {
        console.log("Error: ", error);
      }
    });

    // get and post the gardeners tips data in the database
    app.post("/gardeners-tips", async (req, res) => {
      try {
        const gardenersTipsData = req.body;

        const result = await gardenersTipsCollection.insertOne(
          gardenersTipsData
        );
        res.send(result)
      } catch (error) {
        console.log(error);
      }
    });



    // show gardeners tips data in the server web as api
    app.get('/gardeners-tips', async (req, res) => {
      const cursor = gardenersTipsCollection.find();
      const data = await cursor.toArray();
      res.send(data)
    })

    // show single tips data
    app.get('/gardeners-tips/:id', async (req, res) => {
      const id = req.params.id;
      const query = {_id: new ObjectId(id)};
      const result = await gardenersTipsCollection.findOne(query);
      res.send(result)
    })

    // updating the tips data for like count with patch
    app.patch('/gardeners-tips/:id', async (req, res) => {
      const data = req.body;
      console.log(data.totalLiked)
      const dataNum = data.totalLiked
      const id = req.params.id;
      console.log(id)
      const filter = {_id: new ObjectId(id)}
      const patchData = {
        $set: {
          likeCount: dataNum
        }
      }
      const result = await gardenersTipsCollection.updateOne(filter, patchData);
      res.send(result)
    })

    // get id for delete single tips for each user
    app.delete('/gardeners-tips/:id', async(req, res) => {
      const id = req.params.id;
      const  query = {_id: new ObjectId(id)};
      const result = await gardenersTipsCollection.deleteOne(query);
      res.send(result)
    })

    
  } finally {
    // Ensures that the client will close when you finish/error
  }
}
run().catch(console.dir);

// testing my server
app.get("/", (req, res) => {
  res.send("Hello world from my server");
});

app.listen(port, () => {
  console.log(`Started my server at port ${port}`);
});
