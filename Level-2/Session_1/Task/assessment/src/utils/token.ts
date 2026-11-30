import jsonwebtoken, { JwtPayload } from "jsonwebtoken";
import jwt  from "jsonwebtoken";


export interface TokenPayload {
  id: string;
  email: string;
  role: string;
}

export const generateToken = (payload: TokenPayload): string => {
  // TODO: jwt.sign with process.env.JWT_SECRET, expiresIn "1h"
  const token = jwt.sign(
    payload,
    process.env.JWT_SECRET!,
    {
      expiresIn : "1h"
    }
)
  return token
};

export const verifyToken = (token: string): TokenPayload => {
  // TODO: jwt.verify with process.env.JWT_SECRET
  // TODO: throw if invalid/expired
  const decode = jwt.verify(
    token,
    process.env.JWT_SECRET!,

  )as TokenPayload

  return decode
};
