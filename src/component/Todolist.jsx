import CssBaseline from "@mui/material/CssBaseline";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import { useState, useEffect } from "react";
import SendIcon from "@mui/icons-material/Send";

import TextField from "@mui/material/TextField";

import Todo from "./Todo";
import { useContext } from "react";
import { TodosContext } from "../context/todosContext";
import { v4 as uuidv4 } from "uuid";

// OTHERS

function Todolist() {
  const { todos, setTodos } = useContext(TodosContext);
  const [inputValue, setInputValue] = useState("");

  const [displayedTodosType, setdisplayedTodosType] = useState("all");

  const completedTodos = todos.filter((t) => {
    return t.isCompleted;
  });

  const NotcompletedTodos = todos.filter((t) => {
    return !t.isCompleted;
  });

  let todosToRendered = todos;

  if (displayedTodosType == "Completed") {
    todosToRendered = completedTodos;
  } else if (displayedTodosType == "non-Completed") {
    todosToRendered = NotcompletedTodos;
  }

  const todojsx = todosToRendered.map((t) => {
    return <Todo key={t.id} todo={t} />;
  });

  function changedisplayedType(_, newValue) {
    if (newValue !== null) {
      setdisplayedTodosType(newValue);
    }
  }

  function handleAddClick() {
    if (inputValue.trim() === "") {
      return;
    }
    const newTodo = {
      id: uuidv4(),
      title: inputValue,
      details: "",
      isCompleted: false,
    };

    setTodos([...todos, newTodo]);
    setInputValue("");
  }

  return (
    <Container maxWidth="sm" style={{ background: "white", maxHeight: "80vh",overflow:"scroll" }}>
      <Card sx={{ minWidth: 275 }}>
        <CardContent>
          <Typography variant="h2" component="div">
            مهامي
          </Typography>

          <Divider />
          <ToggleButtonGroup
            exclusive
            value={displayedTodosType}
            onChange={changedisplayedType}
            style={{ direction: "ltr", marginTop: "30px" }}
            color="primary"
          >
            <ToggleButton value="Completed">المنجز</ToggleButton>
            <ToggleButton value="non-Completed">غير المنجز</ToggleButton>
            <ToggleButton value="all">الكل</ToggleButton>
          </ToggleButtonGroup>

          {todojsx}
          {/* FILTER BUTTONS */}

          {/* INPUT + ADD BUTTON */}
          <Grid container style={{ marginTop: "20px" }} spacing={2}>
            <Grid
              size={4}
              sx={{
                display: "flex",
                justifyContent: "space-around",
                alignItems: "center",
              }}
            >
              <Button
                variant="contained"
                style={{
                  padding: "15px",
                  width: "100%",
                  height: "100%",
                }}
                endIcon={<SendIcon />}
                onClick={() => {
                  handleAddClick();
                }}
                disabled={inputValue.length==0}
              >
                أضافة
              </Button>
            </Grid>

            <Grid
              size={8}
              sx={{
                display: "flex",
                justifyContent: "space-around",
                alignItems: "center",
              }}
            >
              <TextField
                style={{ width: "100%" }}
                id="outlined-basic"
                label="عنوان المهمة "
                variant="outlined"
                value={inputValue}
                onChange={(e) => {
                  setInputValue(e.target.value);
                }}
              />
            </Grid>
          </Grid>
          {/* INPUT + ADD BUTTON */}
        </CardContent>
      </Card>

      {/* <ul>
        {task.map((item, index) => (
          <li
            key={index}
            style={{
              background: "red",
              border: "5px solid black",
              padding: "10px",
              marginBottom: "10px",
            }}
          >
            {item}
            <EditIcon />
            <VisibilityIcon />
            <DeleteIcon onClick={() => DeleteTask(item)} />
          </li>
        ))}
      </ul> */}
      {/* <div style={{ marginTop: "300px" }}>
        <input
          type="text"
          style={{ padding: "10px" }}
          value={Inputs}
          onChange={(e) => setInputs(e.target.value)}
        />
        <button
          style={{ padding: "10px", background: "green" }}
          onClick={AddItem}
        >
          Add
        </button>
      </div> */}
    </Container>
  );
}

export default Todolist;
