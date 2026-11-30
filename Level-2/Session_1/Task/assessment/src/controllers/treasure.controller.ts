import { Request, Response } from "express";
import {Treasure} from "../models/treasure.model"

export const getAllTreasures = async (req: Request, res: Response): Promise<Response> => {
  // TODO: read optional req.query.category
  // TODO: build filter; Treasure.find(filter)
  // TODO: 200 { message, treasures }

  try{
    const filter:any = {}
    const category = req.query!.category
    if(category){
      filter.category = category
    }
    const treasures = await Treasure.find(filter)
    return res.status(200).json({
      "message" : "All the tresures : ",
      treasures
    })
  }
  catch(error){
    return res.status(500).json({
      "message" : "internal server error"
    })
  }

};

export const createTreasure = async (req: Request, res: Response): Promise<Response> => {
  // TODO: read name, category, value, description from req.body
  // TODO: Treasure.create(...)
  // TODO: 201 { message, treasure }
  // TODO: wrap in try/catch -> 500
  try{
    const {name, category,value,description} = req.body
    const treasure = await Treasure.create({
      name,
      category,
      value,
      description
    })
    return res.status(201).json({
      "message" : "New treasure created successfully",
      treasure
    })
  }
  catch(error){
    return res.status(500).json({
      "message" : "internal server error"
      
    })
  }

 
};

// BONUS
export const getTreasureById = async (req: Request, res: Response): Promise<Response> => {
  // TODO: read req.params.id, Treasure.findById
  // TODO: not found -> 404
  // TODO: 200 { treasure }
  try{
    const id = req.params.id
    if(!id){
      return res.status(400).json({
        "message" : "ID is required"
      })
    }
    const treasure = await Treasure.findById(id)
    if(!treasure){
      return res.status(404).json({
        "message" : "Not Found"
      })
    }
    return res.status(200).json({
      treasure
    })
  }
  catch(error){
    return res.status(500).json({
      "message" : "internal server error"
    })
  }
  
};
