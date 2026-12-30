import React from 'react'
import {createContext} from "react";
export const postlist = [
  { id: 1, title: "First Post", body: "How Are You Mohammed Allasani? " },
  { id: 2, title: "Second Post", body: "How Are You Ali Allasani ?" },
  { id: 3, title: "Third Post", body: "How Are You Ahmed Allasani ?" },
];



export const PostContext=createContext(postlist);