import { Request, Response, NextFunction } from "express";
import { TokenPayload , verifyToken} from "../utils/token";
import { read } from "node:fs";

export const authMiddleware = (req: Request, res: Response, next: NextFunction): void => {
  // TODO: read "Authorization: Bearer <token>" header
  // TODO: no header -> 401 { message: "No token provided" }
  // TODO: verify the token; invalid/expired -> 401
  // TODO: attach decoded payload to req.user, then next()
  try{
    const token = req.headers.authorization
    if(!token || !token.startsWith("Bearer ")){
        res.status(401).json({
        "message" : "No token provided" 
      })
      return
    }
    const payload = verifyToken(token.split(" ")[1])
    if(!payload){
      res.status(401).json({
        "massgae" : "Invalid token"
      })
      return 
    }
    (req as any).user = payload;
    next();
  }
  catch (e) {
    res.status(500).json({
      message: "internal server error"
    })
    return
  }

}

// BONUS
export const requireRole = (role: string) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    // TODO: if req.user.role !== role -> 403 { message: "Forbidden" }
    // TODO: otherwise next()
    const r = req.user!.role
    if(!req.user || r !== role ){
      res.status(403).json({
        "message" : "Forbidden"

      })
      return
    }
    next()
  }
}
