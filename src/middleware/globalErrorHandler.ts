/* eslint-disable @typescript-eslint/no-unused-vars */
import { NextFunction, Request, Response } from "express";
import { envVars } from "../config/env";
import status from "http-status";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const globalErrorHandler = async (err: any, req: Request, res: Response, next: NextFunction) => {
    if (envVars.NODE_ENV === 'development') {
        console.log("Error from Global Error Handler", err);
    }

    // let errorSources: TErrorSources[] = []
    const statusCode: number = status.INTERNAL_SERVER_ERROR;
    const message: string = 'Internal Server Error';
    // let stack: string | undefined = undefined;

    res.status(500).json({
        success: false,
        message: message,
        error: err.message
    })
}