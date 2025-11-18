import { ArrowRight } from "lucide-react";
import { prisma } from "./lib/db";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";
export default async function Home() {
  const data = await prisma.character.findMany();
  return (
    <div>
      <h1 className="text-xl font-extrabold mb-16 text-cyan-400 drop-shadow-neon select-none flex justify-center">
        CHOOSE AI THAT YOU WANT TO CHAT
      </h1>
      <div>
        {data.map((dt) => {
          return (
            <div
              key={dt.id}
              className="w-100 h-50 flex flex-col justify-center"
            >
              <Link rel="stylesheet" href={`/chat?characterId=${dt.id}`}>
                <Card>
                  <CardHeader>
                    <CardTitle>
                      <h1 className="text-xl font-extrabold mb-16 text-cyan-400 drop-shadow-neon select-none">
                        {dt.name}
                      </h1>
                    </CardTitle>
                    <CardDescription>
                      {" "}
                      <h1 className="text-xl font-extrabold mb-16 text-cyan-400 drop-shadow-neon select-none">
                        AI THAT NAMED {dt.name}
                      </h1>
                    </CardDescription>
                    <CardAction>
                      <ArrowRight />
                    </CardAction>
                  </CardHeader>
                </Card>
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
