/// <reference types="vite/client" />

// Явное объявление типов для CSS-файлов, чтобы TypeScript не ругался
declare module '*.css' {
  const content: Record<string, string>;
  export default content;
}