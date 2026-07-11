import { Request, Response } from "express";
import pool from "../config/db";

export const getEmployees = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {

        const result = await pool.query(
            "SELECT * FROM employees ORDER BY id"
        );

        res.json(result.rows);

    } catch {

        res.status(500).json({
            message: "Server Error"
        });

    }

};

export const getEmployeeById = async (
    req: Request,
    res: Response
): Promise<void> => {

    const { id } = req.params;

    try {

        const result = await pool.query(
            "SELECT * FROM employees WHERE id=$1",
            [id]
        );

        if (result.rows.length === 0) {

            res.status(404).json({
                message: "Employee not found"
            });

            return;

        }

        res.json(result.rows[0]);

    } catch {

        res.status(500).json({
            message: "Server Error"
        });

    }

};

export const createEmployee = async (
    req: Request,
    res: Response
): Promise<void> => {

    const { name, age, department } = req.body;

    try {

        const result = await pool.query(

            `INSERT INTO employees
            (name,age,department)
            VALUES($1,$2,$3)
            RETURNING *`,

            [name, age, department]

        );

        res.status(201).json(result.rows[0]);

    } catch {

        res.status(500).json({
            message: "Server Error"
        });

    }

};

export const updateEmployee = async (
    req: Request,
    res: Response
): Promise<void> => {

    const { id } = req.params;

    const { name, age, department } = req.body;

    try {

        const result = await pool.query(

            `UPDATE employees
            SET name=$1,
            age=$2,
            department=$3
            WHERE id=$4
            RETURNING *`,

            [name, age, department, id]

        );

        if (result.rows.length === 0) {

            res.status(404).json({
                message: "Employee not found"
            });

            return;

        }

        res.json(result.rows[0]);

    } catch {

        res.status(500).json({
            message: "Server Error"
        });

    }

};

export const deleteEmployee = async (
    req: Request,
    res: Response
): Promise<void> => {

    const { id } = req.params;

    try {

        const result = await pool.query(

            "DELETE FROM employees WHERE id=$1 RETURNING *",

            [id]

        );

        if (result.rows.length === 0) {

            res.status(404).json({
                message: "Employee not found"
            });

            return;

        }

        res.json({
            message: "Employee deleted"
        });

    } catch {

        res.status(500).json({
            message: "Server Error"
        });

    }

};