import { useState } from "react";
import { Section } from "./components/Section";
import { Input } from "./components/Input";
import { AddButton } from "./components/AddButton";
import { ItemList } from "./components/ItemList";
import { useTecnologias } from "@/features/Tecnologias/hooks/useTecnologias.js";
import { toast } from "sonner";

export function TecnologiasTab() {
  const { items, add, remove, loading, error } = useTecnologias();
  const [form, setForm] = useState({ name: "", imgUrl: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleAdd = async () => {
    if (!form.name.trim()) {
      toast.error("El nombre es obligatorio");
      return;
    }
    
    try {
      setSubmitting(true);
      await add(form);
      setForm({ name: "", imgUrl: "" });
      toast.success("Tecnología agregada correctamente");
    } catch (err) {
      toast.error("Error al agregar tecnología");
    } finally {
      setSubmitting(false);
    }
  };

  const handleRemove = async (id) => {
    try {
      await remove(id);
      toast.success("Tecnología eliminada");
    } catch (err) {
      toast.error("Error al eliminar tecnología");
    }
  };

  if (loading && items.length === 0) {
    return (
      <Section title="Agregar Tecnología">
        <p className="text-sm text-muted-foreground text-center py-4">Cargando...</p>
      </Section>
    );
  }

  return (
    <Section title="Agregar Tecnología">
      {error && (
        <div className="mb-4 rounded-lg bg-destructive/10 border border-destructive/20 p-3 text-sm text-destructive">
          {error}
        </div>
      )}
      
      <Input 
        placeholder="Nombre *" 
        value={form.name} 
        onChange={(v) => setForm({ ...form, name: v })} 
        disabled={submitting}
      />
      <Input 
        placeholder="URL de imagen / ícono" 
        value={form.imgUrl} 
        onChange={(v) => setForm({ ...form, imgUrl: v })} 
        disabled={submitting}
      />
      <AddButton onClick={handleAdd} disabled={submitting} />
      <ItemList items={items} labelKey="name" subKey="imgUrl" onRemove={handleRemove} />
    </Section>
  );
}
