const Recipe = require("../models/Recipe");

// CREATE
exports.createRecipe = async (req,res)=>{
    try{
        const { recipeName, ingredients, time } = req.body;

        if(!recipeName || !ingredients || !time) {
            return res.status(404).json({
                message: "all fields are required"
            });
        }

        const recipe = new Recipe({ recipeName, ingredients, time });

        const saved = await recipe.save();

        res.json({
            message: "Recipe created",
            data: saved
        });

    }catch(error){
        res.status(500).json({ message: error.message });
    }
};


// GET ALL
exports.getAllRecipes = async (req,res)=>{
    try{
        const recipes = await Recipe.find();

        res.json(recipes);

    }catch(error){
        res.status(500).json({ message: error.message });
    }
};


// GET BY ID
exports.getRecipeById = async (req,res)=>{
    try{
        const recipe = await Recipe.findById(req.params.id);

        if(!recipe){
            return res.status(404).json({ message: "Not found" });
        }

        res.json(recipe);

    }catch(error){
        res.status(500).json({ message: error.message });
    }
};


// DELETE
exports.deleteRecipe = async (req,res)=>{
    try{
        const recipe = await Recipe.findByIdAndDelete(req.params.id);

        if(!recipe){
            return res.status(404).json({ message: "Not found" });
        }

        res.json({
            message: "Deleted",
            data: recipe
        });

    }catch(error){
        res.status(500).json({ message: error.message });
    }
};


// UPDATE (PUT)
exports.updateRecipe = async (req,res)=>{
    try{
        const { recipeName, ingredients, time } = req.body;

        const updated = await Recipe.findByIdAndUpdate(
            req.params.id,
            { recipeName, ingredients, time },
            { returnDocument: "after" }
        );

        if(!updated){
            return res.status(404).json({ message: "Not found" });
        }

        res.json({
            message: "Updated",
            data: updated
        });

    }catch(error){
        res.status(500).json({ message: error.message });
    }
};