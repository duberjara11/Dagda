import { useState } from "react";
import { Section } from "./components/Section";
import { Input } from "./components/Input";
import { AddButton } from "./components/AddButton";
import { ItemList } from "./components/ItemList";
import { useNotas } from "@/features/Notas/hooks/useNotas.js";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

export function NotasTab() {
  const { items, add, remove, loading, error } = useNotas();
  const { developerId } = useAuth();
  const [form, setForm] = useState({ title: "", content: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleAdd = async () => {
    if (!form.title.trim()) {
      toast.error("El título es obligatorio");
      return;
    }
    
    try {
      setSubmitting(true);
      await add({
        ...form,
        developerId,
      });
      setForm({ title: "", content: "" });
      toast.success("Nota agregada correctamente");
    } catch (err) {
      toast.error("Error al agregar nota");
    } finally {
      setSubmitting(false);
    }
  };

  const handleRemove = async (id) => {
    try {
      await remove(id);
      toast.success("Nota eliminada");
    } catch (err) {
      toast.error("Error al eliminar nota");
    }
  };

  if (loading && items.length === 0) {
    return (
      <Section title="Agregar Nota">
        <p className="text-sm text-muted-foreground text-center py-4">Cargando...</p>
      </Section>
    );
  }

  return (
    <Section title="Agregar Nota">
      {error && (
        <div className="mb-4 rounded-lg bg-destructive/10 border border-destructive/20 p-3 text-sm text-destructive">
          {error}
        </div>
      )}
      
      <Input 
        placeholder="Título *" 
        value={form.title} 
        onChange={(v) => setForm({ ...form, title: v })} 
        disabled={submitting}
      />
      <textarea
        placeholder="Contenido"
        value={form.content}
        onChange={(e) => setForm({ ...form, content: e.target.value })}
        rows={4}
        disabled={submitting}
        className="w-full rounded-lg border border-border bg-secondary/50 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none disabled:opacity-50 disabled:cursor-not-allowed"
      />
      <AddButton onClick={handleAdd} disabled={submitting} />
      <ItemList items={items} labelKey="title" subKey="content" onRemove={handleRemove} />
    </Section>
  );
}
