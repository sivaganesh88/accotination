import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "./logo.jpg";

const links = ["home", "about", "services", "contact"];

export default function Navbar() {
  const data=[
    {
      id:1,
      Question:"oummbu?",
      answer:"yes"
    },
    {
      id:2,
      Question:"oummbu?",
      answer:"yes"
    },
    {
      id:3,
      Question:"oummbu?",
      answer:"yes"
    },
    {
      id:4,
      Question:"oummbu?",
      answer:"yes"
    },
    {
      id:5,
      Question:"oummbu?",
      answer:"yes"
    },
  ]
  
  const[pool,setpool]=useState();
  const fun=(id)=>{
      setpool(id==pool?null:id)
  }
  return(
    <div>
        {
          data?
          <span>
           {data.map(dataitem =>(
            <div onClick={()=>fun(dataitem.id)}>
              <span title="question">
                {dataitem.Question}
              </span>
              <span title="answer">
                {pool==dataitem.id?dataitem.answer:null}
              </span>
            </div>
           ))}
          </span>:null
        }
    </div>
  );
}
