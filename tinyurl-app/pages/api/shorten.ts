import type { NextApiRequest, NextApiResponse } from "next";
import prisma from "../../lib/prisma";
import { customAlphabet } from "nanoid";

const nanoid = customAlphabet("abcdefghijklmnopqrstuvwxyz0123456789", 7);

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).end();
  const { url, title } = req.body;

  let shortId = nanoid();
  while (await prisma.link.findUnique({ where: { shortId } })) {
    shortId = nanoid();
  }

  const link = await prisma.link.create({
    data: { url, title: title || null, shortId },
  });

  res.status(201).json({
    shortId,
    shortUrl: `${process.env.NEXT_PUBLIC_BASE_URL}/${shortId}`
  });
}
