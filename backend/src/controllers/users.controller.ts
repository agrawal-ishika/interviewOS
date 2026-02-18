import { Request, Response } from 'express';
import { prisma } from '../prisma';

export async function createUser(req: Request, res: Response) {
  const { email, name } = req.body;

  const user = await prisma.user.create({
    data: { email, name }
  });

  res.status(201).json(user);
}

export async function getUsers(_req: Request, res: Response) {
  const users = await prisma.user.findMany();
  res.json(users);
}
