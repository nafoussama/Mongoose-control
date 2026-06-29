// ==============================
// IMPORTS
// ==============================
const mongoose = require("mongoose");
require("dotenv").config();

// ==============================
// CONNEXION À MONGODB ATLAS
// ==============================
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// ==============================
// DÉFINITION DU SCHÉMA PERSON
// ==============================
const personSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  favoriteFoods: [String],
});

// ==============================
// MODÈLE PERSON
// ==============================
const Person = mongoose.model("Person", personSchema);

// ==============================
// 1. CRÉER ET SAUVEGARDER UNE PERSONNE
// ==============================
const createAndSavePerson = (done) => {
  const person = new Person({
    name: "John",
    age: 25,
    favoriteFoods: ["Pizza", "Burger"],
  });

  person.save((err, data) => {
    if (err) return done(err);
    done(null, data);
  });
};

// ==============================
// 2. CRÉER PLUSIEURS PERSONNES
// ==============================
const createManyPeople = (arrayOfPeople, done) => {
  Person.create(arrayOfPeople, (err, data) => {
    if (err) return done(err);
    done(null, data);
  });
};

// ==============================
// 3. FIND()
// ==============================
const findPeopleByName = (personName, done) => {
  Person.find({ name: personName }, (err, data) => {
    if (err) return done(err);
    done(null, data);
  });
};

// ==============================
// 4. FINDONE()
// ==============================
const findOneByFood = (food, done) => {
  Person.findOne({ favoriteFoods: food }, (err, data) => {
    if (err) return done(err);
    done(null, data);
  });
};

// ==============================
// 5. FIND BY ID
// ==============================
const findPersonById = (personId, done) => {
  Person.findById(personId, (err, data) => {
    if (err) return done(err);
    done(null, data);
  });
};

// ==============================
// 6. FIND -> EDIT -> SAVE
// ==============================
const findEditThenSave = (personId, done) => {
  Person.findById(personId, (err, person) => {
    if (err) return done(err);

    person.favoriteFoods.push("hamburger");

    person.save((err, updatedPerson) => {
      if (err) return done(err);
      done(null, updatedPerson);
    });
  });
};

// ==============================
// 7. FINDONEANDUPDATE
// ==============================
const findAndUpdate = (personName, done) => {
  Person.findOneAndUpdate(
    { name: personName },
    { age: 20 },
    { new: true },
    (err, data) => {
      if (err) return done(err);
      done(null, data);
    }
  );
};

// ==============================
// 8. FIND BY ID AND REMOVE
// ==============================
const removeById = (personId, done) => {
  Person.findByIdAndRemove(personId, (err, data) => {
    if (err) return done(err);
    done(null, data);
  });
};

// ==============================
// 9. REMOVE MANY
// ==============================
const removeManyPeople = (done) => {
  Person.deleteMany({ name: "Mary" }, (err, result) => {
    if (err) return done(err);
    done(null, result);
  });
};

// ==============================
// 10. QUERY CHAIN HELPERS
// ==============================
const queryChain = (done) => {
  Person.find({ favoriteFoods: "burritos" })
    .sort({ name: 1 })
    .limit(2)
    .select("-age")
    .exec((err, data) => {
      if (err) return done(err);
      done(null, data);
    });
};

// ==============================
// EXPORT 
// ==============================
exports.Person = Person;
exports.createAndSavePerson = createAndSavePerson;
exports.createManyPeople = createManyPeople;
exports.findPeopleByName = findPeopleByName;
exports.findOneByFood = findOneByFood;
exports.findPersonById = findPersonById;
exports.findEditThenSave = findEditThenSave;
exports.findAndUpdate = findAndUpdate;
exports.removeById = removeById;
exports.removeManyPeople = removeManyPeople;
exports.queryChain = queryChain;