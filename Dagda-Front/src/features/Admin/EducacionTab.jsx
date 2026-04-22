import { useState } from "react";
import { Section } from "./components/Section";
import { Input } from "./components/Input";
import { AddButton } from "./components/AddButton";
import { ItemList } from "./components/ItemList";
import { useEducacion } from "@/features/Educacion/hooks/useEducacion.js";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

export function EducacionTab() {
  const { items, add, remove, loading, error } = useEducacion();
  const { developerId } = useAuth();
  const [form, setForm] = useState({
    institution: "",
    degree: "",
    fieldOfStudy: "",
    startDate: "",
    endDate: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleAdd = async () => {
    if (!form.institution.trim()) {
      toast.error("La institución es obligatoria");
      return;
    }
    
    try {
      setSubmitting(true);
      await add({
        ...form,
        developerId,
        technologiesIds: [],
      });
      setForm({ institution: "", degree: "", fieldOfStudy: "", startDate: "", endDate: "" });
      toast.success("Educación agregada correctamente");
    } catch (err) {
      toast.error("Error al agregar educación");
    } finally {
      setSubmitting(false);
    }
  };

  const handleRemove = async (id) => {
    try {
      await remove(id);
      toast.success("Educación eliminada");
    } catch (err) {
      toast.error("Error al eliminar educación");
    }
  };

  if (loading && items.length === 0) {
    return (
      <Section title="Agregar Educación">
        <p className="text-sm text-muted-foreground text-center py-4">Cargando...</p>
      </Section>
    );
  }

  return (
    <Section title="Agregar Educación">
      {error && (
        <div className="mb-4 rounded-lg bg-destructive/10 border border-destructive/20 p-3 text-sm text-destructive">
          {error}
        </div>
      )}
      
      <Input 
        placeholder="Institución *" 
        value={form.institution} 
        onChange={(v) => setForm({ ...form, institution: v })} 
        disabled={submitting}
      />
      <Input 
        placeholder="Título / Grado" 
        value={form.degree} 
        onChange={(v) => setForm({ ...form, degree: v })} 
        disabled={submitting}
      />
      <Input 
        placeholder="Campo de estudio" 
        value={form.fieldOfStudy} 
        onChange={(v) => setForm({ ...form, fieldOfStudy: v })} 
        disabled={submitting}
      />
      <div className="grid grid-cols-2 gap-3">
        <Input 
          placeholder="Fecha inicio" 
          value={form.startDate} 
          onChange={(v) => setForm({ ...form, startDate: v })} 
          disabled={submitting}
        />
        <Input 
          placeholder="Fecha fin" 
          value={form.endDate} 
          onChange={(v) => setForm({ ...form, endDate: v })} 
          disabled={submitting}
        />
      </div>
      <AddButton onClick={handleAdd} disabled={submitting} />
      <ItemList items={items} labelKey="degree" subKey="institution" onRemove={handleRemove} />
    </Section>
  );
}
