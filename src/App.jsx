// import { Routes, Route, Link } from "react-router";
// import { useState } from "react";
// import List from "./component/List";
// import { ImagesSizeContext } from "./Context";
// import Hello from "./pages/Hello";
// import Home from "./pages/Home";
// import PostDetails from "./PostDetails";
// import Posts from "./pages/Posts";
// import { PostContext, postlist } from "./pages/postlist";
// import NotFound from "./pages/NotFound";
// import NewPost from "./pages/NewPost";
// import DeletePost from "./pages/DeletePost";
// import PostLayout from "./pages/PostLayout";
// function App() {
//   const [isLarge, setIsLarge] = useState(false);

//   const imageSize = isLarge ? 200 : 100;

//   return (
//     <PostContext.Provider value={postlist}>
//       <>
//         {/* <label>
//         <input
//           type="checkbox"
//           checked={isLarge}
//           onChange={(e) => setIsLarge(e.target.checked)}
//         />
//         Use large images
//       </label>
//       الان
//       <hr />
//       <ImagesSizeContext.Provider value={imageSize}>
//         <List />
//       </ImagesSizeContext.Provider> */}

//         <div>
//           <ul style={{ display: "flex", gap: "10px", fontSize: "32px" }}>
//             <li>
//               <Link to="/hello">Hello</Link>
//             </li>

//             <li>
//               <Link to="/home">Home</Link>
//             </li>

//             <li>
//               <Link to="/posts">Posts</Link>
//             </li>
//           </ul>
//         </div>
//         <Routes>
//           <Route path="/hello" element={<Hello />} />
//           <Route path="/posts" element={<PostLayout />}>
//             <Route index element={<Posts />} />
//             <Route path=":id" element={<PostDetails />} />
//             <Route path="new" element={<NewPost />} />
//             <Route path="delete" element={<DeletePost />} />
//           </Route>

//           <Route path="/home" element={<Home />} />
//           <Route path="/" element={<Home />} />

//           <Route path="*" element={<NotFound />} />
//         </Routes>
//       </>
//     </PostContext.Provider>
//   );
// }
// export default App;

// import * as React from "react";
// import { useState } from "react";
// import Accordion from "@mui/material/Accordion";
// import AccordionActions from "@mui/material/AccordionActions";
// import AccordionSummary from "@mui/material/AccordionSummary";
// import AccordionDetails from "@mui/material/AccordionDetails";
// import Typography from "@mui/material/Typography";
// import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
// import Button from "@mui/material/Button";
// import TextField from "@mui/material/TextField";

// import Switch from "@mui/material/Switch";

// export default function AccordingExample() {
//   const [checked, setChecked] = useState(false);

//   function handleChange(event) {
//     setChecked(event.target.checked);
//   }

//   return (
//     <>
//       <Accordion>
//         <AccordionSummary expandIcon={<ExpandMoreIcon />}>
//           <Typography>What is React?</Typography>
//         </AccordionSummary>

//         <AccordionDetails>
//           <Typography>
//             React is a JavaScript Library building user interface.{" "}
//           </Typography>
//         </AccordionDetails>
//       </Accordion>
//       <Accordion>
//         <AccordionSummary expandIcon={<ExpandMoreIcon />}>
//           <Typography>What is React?</Typography>
//         </AccordionSummary>

//         <AccordionDetails>
//           <Typography>
//             React is a JavaScript Library building user interface.{" "}
//           </Typography>
//         </AccordionDetails>
//       </Accordion>
//       <Accordion>
//         <AccordionSummary expandIcon={<ExpandMoreIcon />}>
//           <Typography>What is React?</Typography>
//         </AccordionSummary>

//         <AccordionDetails>
//           <Typography>
//             <Switch
//               value={checked}
//               checked={checked}
//               onChange={() => {
//                 setChecked((prev) => !prev);
//               }}
//               defaultChecked
//               slotProps={{ input: { "aria-label": "controlled" } }}
//             />
//           </Typography>
//         </AccordionDetails>
//       </Accordion>

//       <Accordion>
//         <AccordionDetails
//           style={
//             !checked
//               ? { height: "200px" }
//               : { height: "100px", background: "red", color: "white" }
//           }
//         >
//           <Typography>Hi Mohammed Allasani. </Typography>
//         </AccordionDetails>
//       </Accordion>
//       <TextField style={{background:"white"}}
//         label="Age"
//         type="text"
//         slotProps={{
//           htmlInput: {
//             inputMode: "number",
//             pattern: "[0-9]*",
//           },
//         }}
//       />
//     </>
//   );
// }
import { useState, useEffect } from "react";
import Todolist from "./component/Todolist";
import { TodosContext } from "./context/todosContext";
import { v4 as uuidv4 } from "uuid";
import { createTheme } from "@mui/material/styles";

export default function App() {
  const theme = createTheme({
    palette: {
      primary: {
        main: "#004d40",
      },
      secondary: {
        main: "#ff9800",
      },
      error: {
        main: "#f44336",
      },
    },
  });
  const initialTodos = [
    {
      id: uuidv4(),
      title: "قراءة كتاب",
      details: "قراءة ملخص عن تطوير الويب",
      isCompleted: false,
    },
    {
      id: uuidv4(),
      title: "تعلم React",
      details: "مراجعة useState و Props",
      isCompleted: false,
    },
  ];

  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : initialTodos;
  });

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))??[];
  }, [todos]);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "green",
        height: "100vh",
      }}
    >
      <TodosContext.Provider value={{ todos, setTodos }}>
        <Todolist />
      </TodosContext.Provider>
    </div>
  );
}
