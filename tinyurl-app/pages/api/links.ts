import type { NextApiRequest, NextApiResponse } from "next";
import prisma from "c/Projects/lib/prisma";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "GET") {
    const links = await prisma.link.findMany({
      orderBy: { createdAt: "desc" },
      include: { clicksLog: true }
    });
    return res.json(links);
  }
  return res.status(405).end();
}
