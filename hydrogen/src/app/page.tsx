"use client";

import { Button, Typography } from "antd";

const { Title, Paragraph } = Typography;

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black">
      <main className="flex flex-col items-center gap-6 text-center p-16">
        <Title>Welcome to Next.js + Ant Design</Title>
        <Paragraph className="max-w-md text-lg text-zinc-600">
          Edit <code>src/app/page.tsx</code> to get started.
        </Paragraph>
        <div className="flex gap-4">
          <Button type="primary" href="https://nextjs.org/docs" target="_blank">
            Next.js Docs
          </Button>
          <Button href="https://ant.design/components/overview" target="_blank">
            Ant Design
          </Button>
        </div>
      </main>
    </div>
  );
}
