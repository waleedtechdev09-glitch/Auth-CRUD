import  {Post}  from "../models/post.model.js";


// CREATE POST 
const createPost = async (req, res) => {
  try {
    console.log(req)
    const { name, description, age } = req.body;

    if (!name || !description || !age) {
      return res.status(400).json({ message: "All Fields Are Required" });
    }

    const newPost = await Post.create({
      name,
      description,
      age,
      image: req.file ? req.file.path : req.body.image || null, 
    });

    res.status(201).json({
      message: "Post Created Successfully",
      post: newPost,
    });
  } catch (error) {
    console.error("POST CREATION ERROR ", error);
    res.status(500).json({ message: error.message });
  }
};


// GET ALL POSTS 
const getAllPosts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const skip = (page - 1) * limit;

    const totalPosts = await Post.countDocuments();
    const posts = await Post.find()
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 }); // latest first

    res.status(200).json({
      posts, // array of posts
      pagination: {
        totalPosts,
        currentPage: page,
        totalPages: Math.ceil(totalPosts / limit),
        limit,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};



// GET SINGLE POST
const getPost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }
    res.status(200).json({
      message: "Post retrieved successfully",
      post: post,
    });
  } catch (error) {
    console.error("POST RETRIEVAL ERROR ", error);
    res.status(500).json({ message: error.message });
  }
}

// UPDATE POST 
const updatePost = async (req, res) => {
  try {
    // BASIC VALIDATIONS
    if(Object.keys(req.body).length===0){
      return res.status(400).json({message:"No Data Provided to Update"});
    }
    // UPDATE POST LOGIC
    const post = await Post.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if(!post){
      return res.status(404).json({message:"Post Not Found"});
    }
    res.status(200).json({
      message: "Post Updated Successfully",
      post: post,
    });
  } catch (error) {
    console.error("INTERNAL SERVER ERROR ", error);
    res.status(500).json({ message: error.message });
  }
}

// DELETE POST 
const deletePost = async (req, res) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);
    if(!post){
      return res.status(404).json({message:"Post Not Found"});
    }
    res.status(200).json({
      message: "Post Deleted Successfully",
      post: post,
    });
  } catch (error) {
    console.error("INTERNAL SERVER ERROR ", error);
    res.status(500).json({ message: error.message });
  }
}


export { createPost, getAllPosts, getPost, updatePost, deletePost };