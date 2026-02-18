import Todo from "../models/Todo.js";

//todo create
export const createTodo = async (req, res) => {
  try {
    //get data from frontend
    const { title } = req.body;

    //validations
    //check if title exists or if it has only spaces
    if (!title || title.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: "Input field is required",
      });
    }
    //check if it dosent start with a number
    if (/^[0-9]/.test(title)) {
      return res.status(400).json({
        success: false,
        message: "Title should not start with a number",
      });
    }

    //if all checks pass, create new object
    const newTodo = new Todo({
      title: title,
      completed: false,
    });
    //save into mongodb
    const savedTodo = await newTodo.save();
    //send response
    return res.status(201).json({
        success: true,
        message: "Todo created successfully",
        savedTodo
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//get all todos
export const getAllTodos = async (req, res) => {
  try {
    //get all todo from db
    const todos = await Todo.find();

    const completed = todos.filter(todo => todo.completed).length;
    const inCompleted = todos.filter(todo => !todo.completed).length;

    //sending response
    return res.status(200).json({
      success: true,
      data: todos,
      count: todos.length,
      completed,
      inCompleted
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//update todos
export const updateTodos = async (req, res) => {
  try {
    //get id from the url
    const { id } = req.params;
    //get data from frontend
    const { title } = req.body;

    //validation checking
    //check if title is given or not
    if (!title || title.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: "Input field is required",
      });
    }
    //check if it dosent start with a number
    if (/^[0-9]/.test(title)) {
      return res.status(400).json({
        success: false,
        message: "Title should not start with a number",
      });
    }

    //save updated todo
    const updatedTodo = await Todo.findByIdAndUpdate(
      id, //find todo by id
      { title }, //what to update
      { new: true, runValidators: true }, //new true returns updated statement not old
    );

    //if no todo found
    if (!updatedTodo) {
      return res.status(404).json({
        success: false,
        message: "no todo found",
      });
    }

    //return updated todo
    return res.status(200).json({
      success: true,
      message: "Todo is updated",
      updatedTodo,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//delete todo
export const deleteTodos = async (req, res) => {
  try {
    const { id } = req.params;

    //find and delete todo
    const deletedTodo = await Todo.findByIdAndDelete(id);

    // check if todo existed
    if (!deletedTodo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    // send success response
    return res.status(200).json({
      success: true,
      message: "Todo deleted successfully",
      deletedTodo
    });

  } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
  }
};

//toggle todo
export const toggleTodos = async (req, res) => {

    try {
        const {id} = req.params;

        const todo = await Todo.findById(id);

        if(!todo){
            return res.status(404).json({
                success:false,
                message:"No todo is found"
            })
        }

        todo.completed = !todo.completed;

        const updatedTodo = await todo.save();

        if(todo.completed){
            return res.status(200).json({
                success:true,
                message:'Todo is checked',
                updatedTodo
            })
        } else {
            return res.status(200).json({
                success:true,
                message:'Todo is unchecked',
                updatedTodo
            })
        }
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }

}
