import { db } from "@/db";
import { notes } from "@/db/schema";
import { addNote, deleteNote } from "@/actions/notes";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";

export default async function NotesPage() {
  const allNotes = await db.select().from(notes).orderBy(notes.id);

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl mx-auto space-y-8">

        <div>
          <h1 className="text-3xl font-bold text-gray-900">Заметки</h1>
        </div>

        <Card className="p-4">
          <form action={addNote} className="flex gap-3">
            <Input 
              name="content" 
              placeholder="Записать..." 
              required 
              className="flex-1"
            />
            <Button type="submit">Добавить</Button>
          </form>
        </Card>

        <div className="space-y-3">
          {allNotes.length === 0 ? (
            <p className="text-center text-gray-500 py-8">Заметок пока нет.</p>
          ) : (
            allNotes.reverse().map((note) => (
              <Card key={note.id} className="p-4 flex justify-between items-center group transition-colors hover:bg-gray-100/50">
                <p className="text-gray-800 break-words flex-1 pr-4">{note.content}</p>
                
                <form action={deleteNote.bind(null, note.id)}>
                  <Button 
                    variant="destructive" 
                    size="sm" 
                    type="submit"
                    className=""
                  >
                    Удалить
                  </Button>
                </form>
              </Card>
            ))
          )}
        </div>

      </div>
    </main>
  );
}