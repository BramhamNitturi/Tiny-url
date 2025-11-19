import { GetServerSideProps } from "next";
import prisma from "../lib/prisma";

export const getServerSideProps: GetServerSideProps = async (ctx) => {
  const id = ctx.params?.id as string;
  const link = await prisma.link.findUnique({
    where: { shortId: id }
  });

  if (!link) return { notFound: true };

  await prisma.link.update({
    where: { id: link.id },
    data: { clicks: { increment: 1 } }
  });

  return {
    redirect: {
      destination: link.url,
      permanent: false
    }
  };
};

export default function Page() { return null; }
