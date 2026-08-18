import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "个人作品集",
  description: "指北旅行、科灵短剧、祁连寻迹、船厂社区、大连足球与四时绒韵项目作品集。",
};

export default function Home() {
  redirect("/portfolio/index.html");
}
