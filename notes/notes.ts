import { api } from "encore.dev/api";
import { APIError } from "encore.dev/api";

// 1. Định nghĩa kiểu dữ liệu (Interface)
interface Note {
  id: string;
  title: string;
  content: string;
}

interface CreateNoteParams {
  title: string;
  content: string;
}

// Giả lập database bằng bộ nhớ tạm (Map)
const notes: Map<string, Note> = new Map();

// 2. Implement CRUD Operations

// API: Tạo Note mới
export const addNote = api(
  { expose: true, method: "POST", path: "/notes" },
  async (params: CreateNoteParams): Promise<Note> => {
    const id = Math.random().toString(36).substring(7); // Tạo ID ngẫu nhiên
    const note = { id, title: params.title, content: params.content };
    notes.set(id, note);
    return note;
  }
);

// API: Lấy tất cả Notes
export const listNotes = api(
  { expose: true, method: "GET", path: "/notes" },
  async (): Promise<{ notes: Note[] }> => {
    return { notes: Array.from(notes.values()) };
  }
);

// API: Lấy Note theo ID
export const getNote = api(
  { expose: true, method: "GET", path: "/notes/:id" },
  async ({ id }: { id: string }): Promise<Note> => {
    const note = notes.get(id);
    if (!note) throw APIError.notFound("Note not found");
    return note;
  }
);