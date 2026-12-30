import React from "react";
import "../App.css";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Divider from "@mui/material/Divider";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Grid from "@mui/material/Grid";

import DriveFileRenameOutlineIcon from "@mui/icons-material/DriveFileRenameOutline";

import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import EditSquareIcon from "@mui/icons-material/EditSquare";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

import { useContext, useState } from "react";
import { TodosContext } from "../context/todosContext";

// Delailog
import Dialog from "@mui/material/Dialog";
import TextField from "@mui/material/TextField";

import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

const Todo = ({ todo, handleCheck }) => {
  const { todos, setTodos } = useContext(TodosContext);
  // function handleCheckClick() {
  //   handleCheck(todo.id);
  // }
  function handleCheckClick() {
    const updatedTodos = todos.map((t) => {
      if (t.id === todo.id) {
        return {
          ...t,
          isCompleted: !t.isCompleted,
        };
      }

      return t;
    });

    setTodos(updatedTodos);
  }
  const [ShowDeleteDialog, setShowDeleteDialog] = useState(false);
  const [ShowUpdateDialog, setShowUpdateDialog] = useState(false);
  const [updatedTodo, setupdatedTodo] = useState({
    title: todo.title,
    details: todo.details,
  });

  //Event HANDERLER
  function handleDeleteClick() {
    setShowDeleteDialog(true);
  }
  //Event HANDERLER

  function handleDeleteConfirme() {
    setShowDeleteDialog(false);
  }

  function handleUpdateClose() {
    setShowUpdateDialog(false);
  }
  function handleDeleteConfirm() {
    const updatedTodos = todos.filter((t) => {
      return t.id !== todo.id;
    });

    setTodos(updatedTodos);
    setShowDeleteDialog(false);
  }

  function handleUpdateConfirme() {
    const updatedTodos = todos.map((t) => {
      if (t.id == todo.id) {
        return { ...t, title: updatedTodo.title, details: updatedTodo.details };
      } else {
        return t;
      }
    });
    setTodos(updatedTodos);
    setShowUpdateDialog(false);
  }

  return (
    <>
      {/* Delete Modal */}
      <Dialog
        style={{ direction: "rtl" }}
        onClose={handleDeleteConfirme}
        open={ShowDeleteDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        role="alertdialog"
      >
        <DialogTitle id="alert-dialog-title">
          {"Use Google's location service?"}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            هل أنت متأكد أنك تريد حذف هذه المهمة؟ لا يمكن التراجع عن هذا الإجراء
            بعد تأكيد الحذف.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteConfirme} autoFocus>
            الأغلاق
          </Button>
          <Button onClick={handleDeleteConfirm}>نعم قم بالحذف </Button>
        </DialogActions>
      </Dialog>

      {/*======== Delete Dailog Modal ========== */}

      {/* Update Dailog Modal */}
      <Dialog
        style={{ direction: "rtl" }}
        onClose={handleUpdateClose}
        open={ShowUpdateDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        role="alertdialog"
      >
        <DialogTitle id="alert-dialog-title">تعديل مهمة</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            required
            margin="dense"
            id="name"
            name="email"
            label="عنوان المهمة "
            type="email"
            fullWidth
            variant="standard"
            value={updatedTodo.title}
            onChange={(e) => {
              setupdatedTodo({ ...updatedTodo, title: e.target.value });
            }}
          />
          <TextField
            autoFocus
            required
            margin="dense"
            id="name"
            name="email"
            label="التفاصيل"
            value={updatedTodo.details}
            onChange={(e) => {
              setupdatedTodo({
                ...updatedTodo,
                details: e.target.value,
              });
            }}
            type="email"
            fullWidth
            variant="standard"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleUpdateClose} autoFocus>
            الأغلاق
          </Button>
          <Button onClick={handleUpdateConfirme}> تأكيد </Button>
        </DialogActions>
      </Dialog>

      {/*======== Update Dailog Modal ========== */}

      <Card
        className="todoCard"
        sx={{
          minWidth: 275,
          background: "#283593",
          color: "white",
          marginTop: 5,
        }}
      >
        <CardContent>
          <Grid container alignItems="center" spacing={2}>
            <Grid
              sx={{
                display: "flex",
                justifyContent: "space-around",
                alignItems: "center",
              }}
              size="grow"
            >
              {/* Delete -Button */}
              <IconButton
                onClick={handleDeleteClick}
                className="IconButton"
                aria-label="delete"
                sx={{
                  color: "red",
                  background: "white",
                  border: "1px solid #8bc34a",
                }}
              >
                <DeleteIcon />
              </IconButton>
              {/* Delete -Button */}

              <IconButton
                onClick={() => setShowUpdateDialog(true)}
                className="IconButton"
                sx={{
                  color: "green",
                  background: "white",
                  border: "1px solid #8bc34a",
                }}
              >
                <DriveFileRenameOutlineIcon />
              </IconButton>

              {/* CHECK ICONS BUTTONS */}
              <IconButton
                className="IconButtons"
                onClick={handleCheckClick}
                sx={{
                  color: todo.isCompleted ? "white" : "#77c321",
                  background: todo.isCompleted ? "#236829" : "white",
                }}
              >
                {" "}
                <CheckCircleIcon />
              </IconButton>
              {/* CHECK ICONS BUTTONS */}
            </Grid>

            <Grid size={8}>
              <Typography
                variant="h5"
                sx={{
                  textDecoration: todo.isCompleted ? "line-through" : "none",
                }}
                textAlign="right"
              >
                {todo.title}{" "}
              </Typography>
              <Typography variant="h7" sx={{ textAlign: "right" }}>
                {todo.details}
              </Typography>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  );
};

export default Todo;
